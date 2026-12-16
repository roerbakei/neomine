require 'tmpdir'
ActionMailer::Base.perform_deliveries = false
# An empty REDMINE_THEME keeps Redmine's default theme, to try the userscript on.
Setting.ui_theme = ENV.fetch('REDMINE_THEME', 'neomine')
exit if Project.exists?(identifier: 'atlas')

Setting.default_language = 'en'
Redmine::DefaultData::Loader.load('en') if Redmine::DefaultData::Loader.no_data?
Setting.login_required = '0'
Setting.text_formatting = 'common_mark'
Setting.gravatar_enabled = '0'
Setting.thumbnails_enabled = '1'
Setting.issue_group_assignment = '1'
Setting.gravatar_default = 'identicon'
Setting.app_title = 'Redmine'
Setting.cross_project_issue_relations = '1'
Setting.issue_list_default_columns = %w[project tracker status priority subject assigned_to due_date updated_on]
Setting.issue_list_default_totals = %w[estimated_hours]

admin = User.find_by!(login: 'admin')
admin.update!(password: 'preview-admin', password_confirmation: 'preview-admin', must_change_passwd: false, firstname: 'Ada', lastname: 'Admin')

people = %w[Lena.Peeters Tom.Janssens Sara.Maes Yusuf.Demir Noor.Wouters].map do |name|
  first, last = name.split('.')
  User.create!(login: name.downcase, firstname: first, lastname: last, mail: "#{name.downcase}@example.com",
               password: 'preview-user', password_confirmation: 'preview-user', status: User::STATUS_ACTIVE)
end
lena, tom, sara, yusuf, noor = people
platform = Group.create!(lastname: 'Platform team')
platform.users << tom << yusuf

manager = Role.find_by!(name: 'Manager')
developer = Role.find_by!(name: 'Developer')
reporter = Role.find_by!(name: 'Reporter')
bug, feature, support = %w[Bug Feature Support].map { |t| Tracker.find_by!(name: t) }
statuses = IssueStatus.all.index_by(&:name)
priorities = IssuePriority.all.index_by(&:name)
development = TimeEntryActivity.find_by!(name: 'Development')
design = TimeEntryActivity.find_by!(name: 'Design')

environment = IssueCustomField.create!(name: 'Environment', field_format: 'list', possible_values: %w[Production Staging Development],
                                       is_for_all: true, is_filter: true, trackers: [bug, support])

def project(identifier, name, description, parent = nil)
  Project.create!(identifier: identifier, name: name, description: description, is_public: true, parent: parent,
                  enabled_module_names: %w[issue_tracking time_tracking news documents files wiki repository boards calendar gantt],
                  trackers: Tracker.all)
end

atlas = project('atlas', 'Atlas', "Customer self-service platform.\n\nOne login for invoices, contracts and support.")
api = project('atlas-api', 'Atlas API', 'Public REST API and the jobs behind it.', atlas)
web = project('atlas-web', 'Atlas Web', 'The customer-facing web app.', atlas)
infra = project('infrastructure', 'Infrastructure', 'Clusters, pipelines and on-call.')

[atlas, api, web].each do |p|
  Member.create!(project: p, principal: lena, roles: [manager])
  [tom, sara, yusuf].each { |u| Member.create!(project: p, principal: u, roles: [developer]) }
  Member.create!(project: p, principal: noor, roles: [reporter])
end
Member.create!(project: infra, principal: yusuf, roles: [manager])
Member.create!(project: infra, principal: tom, roles: [developer])
Member.create!(project: infra, principal: platform, roles: [developer])

v14 = Version.create!(project: atlas, name: '1.4', effective_date: Date.today - 40, sharing: 'tree',
                      description: 'Invoice archive')
v15 = Version.create!(project: atlas, name: '1.5', effective_date: Date.today + 12, sharing: 'tree',
                      description: 'Self-service contract changes')
v20 = Version.create!(project: atlas, name: '2.0', effective_date: Date.today + 90, sharing: 'tree',
                      description: 'Single sign-on and the new dashboard')
IssueCategory.create!(project: api, name: 'Authentication', assigned_to: tom)
IssueCategory.create!(project: web, name: 'Billing')

def issue(project, tracker, subject, author:, status: 'New', priority: 'Normal', assignee: nil, version: nil, due: nil,
          start: nil, done: 0, estimate: nil, parent: nil, description: nil, env: nil, field: nil, created: 20)
  User.current = author
  i = Issue.new(project: project, tracker: tracker, subject: subject, author: author, assigned_to: assignee,
                status: IssueStatus.find_by!(name: status), priority: IssuePriority.find_by!(name: priority),
                fixed_version: version, due_date: due, start_date: start || Date.today - 20, done_ratio: done,
                estimated_hours: estimate, parent_issue_id: parent&.id, description: description)
  i.custom_field_values = { field.id => env } if env
  i.save!
  at = created.days.ago
  Issue.where(id: i.id).update_all(created_on: at, updated_on: at)
  parent&.journals&.order(:id)&.last&.update_columns(created_on: at, updated_on: at)
  i
end

def upload(path, user)
  Attachment.create!(file: File.binread(path), filename: File.basename(path), author: user,
                     content_type: Redmine::MimeType.of(path))
end

def change(issue, user, days_ago, notes = nil, private: false, status: nil, priority: nil, assignee: :keep, files: [], **attrs)
  User.current = user
  issue = Issue.find(issue.id)
  issue.init_journal(user, notes)
  issue.save_attachments(files.map { |path| { 'token' => upload(path, user).token } }) if files.any?
  issue.private_notes = private
  issue.status = IssueStatus.find_by!(name: status) if status
  issue.priority = IssuePriority.find_by!(name: priority) if priority
  issue.assigned_to = assignee unless assignee == :keep
  issue.assign_attributes(attrs)
  issue.save!
  at = days_ago.days.ago
  issue.journals.order(:id).last.update_columns(created_on: at, updated_on: at)
end

sso = issue(api, feature, 'Sign in with the customer\'s own identity provider', author: lena, created: 18,
            assignee: tom, version: v20, due: Date.today + 21, estimate: 32,
            description: <<~MD)
              Customers want their staff to sign in with the identity provider they already use.

              ## Scope

              - SAML 2.0 and OpenID Connect
              - One provider per customer, configured by our support team
              - Existing passwords keep working until the customer switches over

              > [!WARNING]
              > Switching a customer over signs out all of their staff who are signed in.

              ## Out of scope

              Provisioning users from the provider (SCIM) is a separate ticket.

              ```yaml
              sso:
                provider: oidc
                issuer: https://login.example.com
                client_id: atlas-web
              ```
            MD
metadata = issue(api, feature, 'Read provider metadata from a URL', author: tom, status: 'Resolved', assignee: tom,
                 version: v20, done: 100, estimate: 6, parent: sso, created: 16)
groups = issue(api, feature, 'Map provider groups to Atlas roles', author: tom, status: 'In Progress', assignee: sara, version: v20,
               done: 30, estimate: 10, parent: sso, due: Date.today + 20, created: 15)
clock = issue(api, bug, 'Login loops when the provider clock runs ahead', author: noor, status: 'New', priority: 'Urgent', created: 4,
      assignee: tom, version: v20, parent: sso, env: 'Staging', field: environment, due: Date.today - 2,
      description: 'Assertions issued a few seconds in the future are rejected, the browser bounces back to the provider and tries again.')

invoice_pdf = issue(web, bug, 'Invoice PDF shows the VAT number twice', author: noor, status: 'New', priority: 'High', created: 6,
                    assignee: sara, version: v15, env: 'Production', field: environment, due: Date.today + 5,
                    description: "Open any invoice from March onwards and download the PDF.\n\nThe VAT number is printed in the header and again under the address.")
issue(web, feature, 'Let customers change their billing contact', author: lena, status: 'In Progress', assignee: sara,
      version: v15, done: 60, estimate: 12, due: Date.today + 10)
issue(web, feature, 'Show contract end date on the dashboard', author: lena, status: 'Feedback', assignee: lena,
      version: v15, done: 80, estimate: 4)
datepicker = issue(web, bug, 'Date picker opens behind the cookie banner', author: noor, priority: 'Low',
                   assignee: yusuf, version: v15, env: 'Production', field: environment, created: 12)
issue(web, support, 'Customer cannot find the invoice archive', author: noor, status: 'Closed', assignee: lena, version: v14, done: 100)
issue(web, feature, 'Invoice archive with search', author: lena, status: 'Closed', assignee: sara, version: v14, done: 100, estimate: 20)
issue(api, bug, 'Rate limit headers missing on 429 responses', author: yusuf, status: 'New', assignee: nil, version: v15,
      env: 'Production', field: environment)
issue(api, feature, 'Paginate the contracts endpoint', author: tom, status: 'New', priority: 'Low', assignee: tom, version: v20, estimate: 5)
sandbox = issue(api, support, 'Partner asks for a sandbox API key', author: noor, assignee: yusuf, created: 7)
issue(atlas, feature, 'Write the 2.0 release notes', author: lena, status: 'New', assignee: lena, version: v20, due: Date.today + 85)
issue(atlas, bug, 'Typo in the welcome mail', author: noor, status: 'Rejected', priority: 'Low', assignee: lena)
upgrade = issue(infra, feature, 'Upgrade the production cluster', author: yusuf, status: 'In Progress', priority: 'High',
                assignee: yusuf, done: 20, estimate: 16, due: Date.today + 7, created: 9)
issue(infra, bug, 'Nightly backup job exceeds its window', author: tom, status: 'New', priority: 'Urgent', assignee: yusuf,
      env: 'Production', field: environment, due: Date.today - 1)
issue(infra, feature, 'Move build runners to spot instances', author: yusuf, status: 'New', assignee: platform, estimate: 8,
      due: Date.today + 30)
issue(infra, support, 'Rotate the staging TLS certificate', author: yusuf, status: 'Resolved', assignee: tom, done: 100)

IssueRelation.create!(issue_from: metadata, issue_to: invoice_pdf, relation_type: 'relates')
IssueRelation.create!(issue_from: upgrade, issue_to: sso, relation_type: 'precedes')

change(sso, lena, 17, "Spoke with two customers: both run Azure AD, so OIDC first, SAML after.")
change(sso, tom, 15, nil, status: 'In Progress')
change(sso, tom, 9, "Metadata import works against Azure AD and Keycloak. Group mapping is next.")
change(sso, sara, 6, <<~MD)
  Azure AD sends group claims as object IDs, not names. I map on the ID and show the name from the Graph API.

  ```json
  { "groups": ["5f1c…", "a93e…"] }
  ```
MD
change(sso, lena, 3, "Fine for me. Can users without any mapped group still sign in?")
change(sso, tom, 2, "Yes, they get the Viewer role. Added that to the acceptance criteria.", assignee: sara)
change(sso, yusuf, 1, "The staging identity provider certificate expires next week. I will renew it before the demo.", private: true)

change(groups, sara, 8, "Started. The mapping table lives per customer.")
change(clock, tom, 2, "Allowing 60 seconds of clock skew fixes it locally. Checking what the SAML library recommends.")

change(invoice_pdf, sara, 5, "Reproduced. The address block prints `vat_number` when the customer has one, and the header always does.",
       status: 'In Progress')
change(invoice_pdf, noor, 4, "The customer asks whether old invoices get fixed too, or only new ones.")
change(invoice_pdf, sara, 3, "The PDF is built on download, so every invoice is fixed at once. No data to migrate.", done_ratio: 50)
change(invoice_pdf, lena, 1, nil, priority: 'Urgent', due_date: Date.today + 3)

screens = Dir.mktmpdir
system('convert', '-size', '960x600', 'gradient:#d8e2ee-#9db4cc', '-fill', '#ffffff', '-draw', 'roundrectangle 300,140 660,460 12,12',
       '-fill', '#2f6fb3', '-draw', 'rectangle 340,380 620,420', File.join(screens, 'safari-date-picker.png'), exception: true)
File.write(File.join(screens, 'console.log'), "TypeError: picker.show is not a function\n    at open (datepicker.js:41)\n")
change(datepicker, yusuf, 10, "Only on Safari. The banner sets a higher z-index than the picker.", status: 'In Progress',
       files: [File.join(screens, 'safari-date-picker.png'), File.join(screens, 'console.log')])
change(datepicker, yusuf, 8, "Fixed in the shared layer stack. Can you check on your iPhone?", status: 'Resolved', done_ratio: 100)
change(datepicker, noor, 7, "Works on my phone now.")

change(sandbox, yusuf, 6, "Which partner is it, and do they need write access?", status: 'Feedback', assignee: noor)
change(sandbox, noor, 5, "Read-only is enough for now. Sending you their contact.", assignee: yusuf)

change(upgrade, yusuf, 3, "Node pool one is drained and upgraded. Pool two tomorrow morning.", done_ratio: 50)
change(upgrade, tom, 2, "Monitoring looks clean after pool one.")

[[tom, sso, 6, development, 'Metadata import'], [tom, sso, 3.5, development, 'Azure AD test tenant'],
 [sara, invoice_pdf, 1.5, development, 'Reproduce and find the template'], [lena, sso, 2, design, 'Customer interviews'],
 [yusuf, upgrade, 4, development, 'Drain and upgrade node pool one']].each_with_index do |(user, issue, hours, activity, comment), i|
  TimeEntry.create!(project: issue.project, issue: issue, user: user, author: user, hours: hours, activity: activity,
                    comments: comment, spent_on: Date.today - i)
end

wiki = Wiki.find_or_create_by!(project: atlas) { |w| w.start_page = 'Wiki' }
handbook = WikiPage.new(wiki: wiki, title: 'Wiki').tap do |page|
  page.content = WikiContent.new(page: page, author: lena, text: <<~MD)
    # Atlas handbook

    {{toc}}

    ## Getting started

    Clone the repository and start the stack:

    ```shell
    git clone git@example.com:atlas/atlas.git
    docker compose up
    ```

    The web app runs on `http://localhost:3000`. Sign in with any seeded user.

    ## Release process

    | Step | Who | When |
    | --- | --- | --- |
    | Freeze the version | Product owner | Monday |
    | Run the regression suite | Developers | Tuesday |
    | Deploy to production | On-call | Wednesday |

    > Never deploy on Friday afternoon. Monday you will thank yourself.

    ## Releases

    | Version | Released | Issues closed | Size (MB) |
    | --- | --- | --- | --- |
    | 1.2 | 14/03/2026 | 31 | 9,8 |
    | 1.3 | 02/06/2026 | 112 | 11,2 |
    | 1.4 | 28/10/2026 | 48 | 12,4 |

    ## Contacts

    - Product owner: Lena Peeters
    - On-call this week: Yusuf Demir
  MD
  page.save!
end

User.current = tom
handbook.reload.content.tap do |content|
  content.text = content.text.sub("## Contacts", <<~MD.chomp)
    ## Before you deploy

    > [!NOTE]
    > The regression suite takes about forty minutes.

    > [!TIP]
    > Run `make smoke` first. It catches most broken builds in two minutes.

    > [!IMPORTANT]
    > Every release needs a tag that matches the version in Redmine.

    > [!CAUTION]
    > A database migration cannot be rolled back. Take a backup first.

    ## Contacts
  MD
  content.author = tom
  content.comments = 'Add the deploy checklist'
  content.save!
end

news = News.create!(project: atlas, author: lena, title: 'Atlas 1.4 is live',
             summary: 'Customers can now search their invoice archive.',
             description: 'The archive keeps seven years of invoices. Search works on number, date and amount.')
Comment.create!(commented: news, author: tom, content: 'Search by amount already saved support a few calls today.')
general = Board.create!(project: atlas, name: 'General', description: 'Questions and ideas about Atlas')
topic = Message.create!(board: general, author: sara, subject: 'Which identity providers do our customers use?',
                        content: 'Before we build the SAML part: does anyone know which providers our customers run?')
Message.create!(board: general, parent: topic, author: lena, subject: "RE: #{topic.subject}",
                content: 'From the interviews: mostly Azure AD, two on Keycloak, one on Okta.')
Message.create!(board: general, parent: topic, author: tom, subject: "RE: #{topic.subject}",
                content: 'Then OIDC covers all of them. SAML can wait for 2.1.')
Message.create!(board: general, author: noor, subject: 'Dark mode for the customer portal?',
                content: 'Three customers asked for it this month.')

Document.create!(project: atlas, category: DocumentCategory.first, title: 'Security review 2026',
                 description: 'Findings and follow-ups from the yearly external review.')

source = Dir.mktmpdir
repository_path = '/usr/src/redmine/sqlite/atlas-api.git'
git = ->(*args, env: {}) { system(env, 'git', '-C', source, *args, exception: true) }
git.call('init', '-q', '-b', 'main')
[[tom, 15, 'lib/oidc/discovery.rb', "Read the provider's discovery document\n\nrefs ##{sso.id}"],
 [tom, 9, 'lib/oidc/metadata.rb', "Import provider metadata from a URL\n\nrefs ##{metadata.id}"],
 [sara, 6, 'lib/oidc/groups.rb', "Map group claims on their object ID\n\nrefs ##{groups.id}"],
 [tom, 2, 'lib/saml/clock.rb', "Allow 60 seconds of clock skew\n\nrefs ##{clock.id}"]].each do |user, days_ago, file, message|
  FileUtils.mkdir_p(File.join(source, File.dirname(file)))
  File.write(File.join(source, file), "# #{message.lines.first}")
  date = days_ago.days.ago.iso8601
  git.call('add', '-A')
  git.call('-c', "user.name=#{user.name}", '-c', "user.email=#{user.mail}", 'commit', '-q', '-m', message, '--date', date,
           env: { 'GIT_COMMITTER_DATE' => date })
end
system('git', 'clone', '-q', '--bare', source, repository_path, exception: true)
Repository::Git.create!(project: api, url: repository_path, identifier: 'atlas-api', is_default: true).fetch_changesets
if Redmine::Plugin.installed?(:git_hosting)
  %w[atlas-api-docs atlas-api-jobs atlas-api-loadtest atlas-api-deploy].each do |identifier|
    Repository::Git.create!(project: api, url: repository_path, identifier: identifier)
  end
end

if defined?(Reaction)
  [lena, sara].each { |user| Reaction.create!(reactable: news, user: user) }
  sso.journals.where.not(notes: '').each_with_index do |journal, i|
    people.first(i % 3).each { |user| Reaction.create!(reactable: journal, user: user) }
  end
end
if Issue.method_defined?(:tag_list=)
  { 'Sign in with the customer' => %w[sso security], 'Login loops' => %w[sso], 'Invoice PDF' => %w[billing customer-reported],
    'Date picker' => %w[frontend customer-reported], 'Nightly backup' => %w[infra] }.each do |subject, tags|
    Issue.where('subject LIKE ?', "#{subject}%").each { |i| i.tag_list = tags; i.save! }
  end
end
v14.update!(status: 'closed')
Issue.find_each do |i|
  last = i.journals.maximum(:created_on)
  Issue.where(id: i.id).update_all(updated_on: last) if last
end
