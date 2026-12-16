class GitHostingHooks < Redmine::Hook::ViewListener
  render_on :view_projects_show_left, partial: 'git_hosting/urls'
end
