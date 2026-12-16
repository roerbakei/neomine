require_relative 'lib/git_hosting_hooks'

Redmine::Plugin.register :git_hosting do
  name 'Redmine Git Hosting (preview stand-in)'
  description "Renders Redmine Git Hosting's clone URLs on the project overview, without gitolite."
  version '0.1.0'
end
