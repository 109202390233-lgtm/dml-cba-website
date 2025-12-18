export function createPageUrl(pageName) {
  switch (pageName) {
    case 'Home': return '/';
    case 'Rights': return '/rights';
    case 'Responsibilities': return '/responsibilities';
    case 'Protectors': return '/protectors';
    case 'Survey': return '/survey';
    case 'Research': return '/research';
    case 'Sources': return '/sources';
    case 'AdminLogin': return '/admin-login';
    case 'Admin': return '/admin';
    default: return '/';
  }
}
