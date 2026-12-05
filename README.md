# Employ Portal

Employ Portal is an Expo (React Native) app for employees. Users create an account or sign in with **Supabase Auth**, and once signed in they can view protected screens such as **My Shifts** and **Payroll**. Signed-out users cannot reach those screens.

Built with Expo Router, Supabase Auth, React Hook Form and Zod.

## Features

- **Sign up, sign in and sign out** with Supabase Auth
- **Form validation** with React Hook Form and Zod (valid email, password of at least 8 characters, matching passwords)
- **Loading indicators and clear error messages** for invalid credentials, weak passwords and network errors
- **Protected screens:** only signed-in users can open them
- **Session restore:** the session is saved on the device (AsyncStorage), so users stay signed in after closing the app; on launch a loading screen shows while it is restored
- **My Shifts:** upcoming and completed shifts, next shift and total upcoming hours
- **Payroll:** next payment, current pay period estimate and recent pay stubs

## Setup

### Requirements

- Node.js (LTS) and npm
- An Android emulator (Android Studio) or the Expo Go app on an Android phone
- A free Supabase account

### 1. Clone and install

```bash
git clone https://github.com/M3LTY0/SupaBaseAuth.git
cd SupaBaseAuth/supauth
npm install
```

### 2. Add your environment variables

Copy the example file and fill in your own Supabase values:

```bash
cp .env.example .env
```

```
EXPO_PUBLIC_SUPABASE_URL=your-project-url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

The `.env` file is listed in `.gitignore`, so your keys are never committed. **Do not** paste real keys into this README or any other tracked file.

### 3. Run the app

```bash
npx expo start
```

Press `a` to open the Android emulator, or scan the QR code with Expo Go.

## Supabase project setup notes

1. Create a new project at [supabase.com](https://supabase.com).
2. Go to **Project Settings → API Keys** (or **Connect**) and copy the **Project URL** into `EXPO_PUBLIC_SUPABASE_URL` and the **publishable key** (shown as the **anon public** key on older projects) into `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in your `.env` file. Never use the secret / `service_role` key in the app.
3. Go to **Authentication → Providers** and make sure **Email** is enabled.
4. For easier testing, you can turn off **Confirm email** under **Authentication → Providers → Email**. If it stays on, the Sign Up screen tells new users to check their email, and they must click the confirmation link before they can sign in.
5. The My Shifts and Payroll screens currently use sample data from `lib/employeeData.ts`, so no database tables are needed to run the app.

## Test account

| Email | Password |
|---|---|
| `admin@employportal.com` | password123 |

Or create your own account from the Sign Up screen.

## Project structure

```
supauth/
├── src/app/          # Screens (Expo Router file-based routing)
│   ├── _layout.tsx       # Loading screen on launch, then (auth) when signed out or (tabs) when signed in
│   ├── (auth)/           # Brackets keep the folder name out of the URL
│   │   ├── signIn.tsx
│   │   └── signUp.tsx
│   └── (tabs)/           # Bottom tab bar, only after signing in
│       ├── _layout.tsx   # Tab bar setup + signed-in email and Log Out button
│       ├── index.tsx     # Home
│       ├── shifts.tsx    # My Shifts (protected)
│       └── payroll.tsx   # Payroll (protected)
├── lib/
│   ├── supabase.ts       # Supabase client (reads .env, keeps the session in AsyncStorage)
│   ├── AuthProvider.tsx  # Session state + loading flag shared with the whole app
│   ├── authErrors.ts     # Turns Supabase/network errors into readable messages
│   └── employeeData.ts   # Sample shift and payroll data + helpers
├── schemas/
│   └── schemas.ts        # Zod validation schemas for sign in and sign up
├── styles/
│   └── formStyles.ts     # Shared styles
├── .env.example          # Template for environment variables
└── .gitignore
```

## Team

| Member | Contributions |
|---|---|
| Olafehintolu Folarin-Lewu | Supabase configuration, authentication flow, protected routing and session handling |
| Adil Khan | My Shifts and Payroll screens, sample data and helpers, README and environment setup docs |
| Braden Ouellet | Login, SignUp and Admin pages, Initial authenitcation flow,  |
| Chiagoziem Ohanekwu | *(to be filled in)* |

See the attribution list submitted on Brightspace for full details.
