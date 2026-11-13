frontend/
│
├── public/
│   ├── logo.png
│   ├── logo.ico
│   └── images/
│       └── Hero.png
│
├── src/
│   │
│   ├── pages/
│   │   ├── AvailabilityPage.jsx
│   │   ├── ClientsPage.jsx
│   │   ├── RoomsPage.jsx
│   │   ├── PlanningPage.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ConfirmationPage.jsx
│   │   ├── BookingPage.jsx
│   │   ├── SettingsPage.jsx
│   │   ├── CheckIn.jsx
│   │   ├── CheckOut.jsx
│   │   ├── PaymentPage.jsx
│   │   ├── Invoices.jsx
│   │   ├── Reports.jsx
│   │   └── ForgotPassword.jsx
│   │
│   ├── components/
│   │   ├── Card.jsx
│   │   ├── Button.jsx
│   │   ├── Logout.jsx
│   │   ├── Calendar.jsx
│   │   ├── Input.jsx
│   │   ├── Password.jsx
│   │   ├── FormField.jsx
│   │   ├── Toast.jsx
│   │   ├── Table.jsx
│   │   ├── Modal.jsx
│   │   ├── Select.jsx
│   │   ├── Text.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchInput.jsx
│   │   ├── Badge.jsx
│   │   ├── Avatar.jsx
│   │   ├── EmailInput.jsx
│   │   ├── RoomCard.jsx
│   │   ├── UserCard.jsx
│   │   ├── Grid.jsx
│   │   ├── DatePicker.jsx
│   │   ├── Rating.jsx
│   │   ├── Stepper.jsx
│   │   ├── Loader.jsx
│   │   ├── Chart.jsx
│   │   ├── Filters.jsx
│   │   ├── Pagination.jsx
│   │   ├── PayCard.jsx
│   │   ├── InvoiceCard.jsx
│   │   └── ConfirmDialog.jsx
│   │
│   ├── layouts/
│   │   ├── AdminLayout.jsx
│   │   └── AuthLayout.jsx
│   │
│   ├── services/
│   │   ├── chambre.js
│   │   ├── clients.js
│   │   ├── reservation.js
│   │   ├── disponibilite.js
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   ├── planning.js
│   │   ├── paiement.js
│   │   └── invoice.js
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useChambres.js
│   │   ├── useClients.js
│   │   ├── useReservations.js
│   │   ├── useDisponibilites.js
│   │   ├── usePlanning.js
│   │   ├── useDashboard.js
│   │   ├── usePagination.js
│   │   ├── useDebounce.js
│   │   └── useNotifications.js
│   │
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   │
│   ├── contexts/
│   │   ├── AuthContext.jsx
│   │   ├── AppContext.jsx
│   │   └── NotificationContext.jsx
│   │
│   ├── constants/
│   │   └── colors.js
│   │
│   ├── data/
│   │   ├── initialRooms.js
│   │   ├── initialClients.js
│   │   ├── initialReservations.js
│   │   └── initialSettings.js
│   │
│   ├── utils/
│   │   ├── storage.js
│   │   ├── dateUtils.js
│   │   ├── priceUtils.js
│   │   ├── validation.js
│   │   └── invoiceUtils.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── vite.config.js