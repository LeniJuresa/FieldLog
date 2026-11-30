const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/HomePage.vue') },
      { path: 'second', component: () => import('@/pages/SecondPage.vue') },
      { path: 'prijava', component: () => import('@/pages/LoginPage.vue') },
      { path: 'registracija', component: () => import('@/pages/RegisterPage.vue') },
      { path: 'opazanja', component: () => import('@/pages/ObservationsPage.vue'), meta: { requiresAuth: true } },
      { path: 'novo-opazanje', component: () => import('@/pages/NewObservationPage.vue'), meta: { requiresAuth: true } },
      { path: 'opazanje/id:', component: () => import('@/pages/ObservationDetailsPage.vue'), meta: { requiresAuth: true } },
      { path: 'senzori', component: () => import('@/pages/SensorsPage.vue'), meta: { requiresAuth: true } },
      { path: 'profil', component: () => import('@/pages/ProfilePage.vue'), meta: { requiresAuth: true } },
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
