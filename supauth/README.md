# Employ Portal

Employ Portal is an Expo (React Native) app for employees. Users create an account or sign in with **Supabase Auth**, and once signed in they can view protected screens such as **My Shifts** and **Payroll**. Signed-out users cannot reach those screens.

Built with Expo Router, Supabase Auth, React Hook Form and Zod.

## Features

- **Sign up, sign in and sign out** with Supabase Auth
- **Form validation** with React Hook Form and Zod (valid email, password of at least 8 characters, matching passwords)
- **Loading indicators and clear error messages** for invalid credentials, weak passwords and network errors
- **Protected screens:** only signed-in users can open them
- **Session restore:** the app checks for an existing session on launch and shows a loading screen while it does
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
2. Go to **Project Settings → API** and copy the **Project URL** and the **anon public key** into your `.env` file.
3. Go to **Authentication → Providers** and make sure **Email** is enabled.
4. For easier testing, you can turn off **Confirm email** under **Authentication → Providers → Email**. If it stays on, new users must click the link in their confirmation email before they can sign in.
5. The My Shifts and Payroll screens currently use sample data from `lib/employeeData.ts`, so no database tables are needed to run the app.

## Test account

| Email | Password |
|---|---|
| `test@employportal.com` | *(shared with the instructor on Brightspace)* |

Or create your own account from the Sign Up screen.

## Project structure

```
supauth/
├── src/app/          # Screens (Expo Router file-based routing)
│   ├── _layout.tsx       # Shows (auth) when signed out, (tabs) when signed in
│   ├── (auth)/           # Brackets keep the folder name out of the URL
│   │   ├── signIn.tsx
│   │   └── signUp.tsx
│   └── (tabs)/           # Bottom tab bar, only after signing in
│       ├── _layout.tsx   # Tab bar setup
│       ├── index.tsx     # Home
│       ├── shifts.tsx    # My Shifts (protected)
│       └── payroll.tsx   # Payroll (protected)
├── lib/
│   ├── auth.tsx          # Temporary sign-in state (swap for Supabase later)
│   ├── schemas.ts        # Zod validation schemas
│   └── employeeData.ts   # Sample shift and payroll data + helpers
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
| Braden Ouellet | *(to be filled in)* |
| Chiagoziem Ohanekwu | *(to be filled in)* |

See the attribution list submitted on Brightspace for full details.
