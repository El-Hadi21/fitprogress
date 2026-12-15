import { createBrowserRouter, type RouteObject } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { PlaceholderPage } from '@/components/shared/PlaceholderPage'
import { DashboardPage } from '@/features/dashboard/DashboardPage'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'exercises',
        element: (
          <PlaceholderPage
            title="Catalogue d'exercices"
            description="Parcourez les exercices prédéfinis et ajoutez vos exercices personnalisés."
          />
        ),
      },
      {
        path: 'training',
        element: (
          <PlaceholderPage
            title="Programmes & Séances"
            description="Créez vos routines et lancez une séance d'entraînement."
          />
        ),
      },
      {
        path: 'stats',
        element: (
          <PlaceholderPage
            title="Statistiques & Progression"
            description="Suivez vos records personnels (PR), volumes hebdomadaires et tendances."
          />
        ),
      },
    ],
  },
]

export const router = createBrowserRouter(routes)
