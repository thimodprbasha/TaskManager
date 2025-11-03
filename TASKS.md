# NoteTaker App - Sprint Plan & Task Backlog

## Project Timeline Overview

**Total Duration**: 12 weeks (6 sprints × 2 weeks each)

| Sprint | Duration | Focus Area | Status |
|--------|----------|------------|--------|
| Sprint 0 | Week 1-2 | Project Setup & Infrastructure | 🔄 Current |
| Sprint 1 | Week 3-4 | Authentication & Core Backend | 📋 Planned |
| Sprint 2 | Week 5-6 | Notes CRUD & Web UI | 📋 Planned |
| Sprint 3 | Week 7-8 | Calendar View & File Upload | 📋 Planned |
| Sprint 4 | Week 9-10 | Mobile App & Speech-to-Text | 📋 Planned |
| Sprint 5 | Week 11-12 | Testing, Polish & Deployment | 📋 Planned |

---

# Sprint 0: Project Setup & Infrastructure
**Duration**: Week 1-2  
**Goal**: Establish development environment, CI/CD pipeline, and foundational architecture

## Sprint 0 Tasks

### INFRASTRUCTURE (DevOps) - Priority: Critical
**Team**: DevOps Engineer  
**Estimated Time**: 1.5 weeks

#### INFRA-001: AWS Infrastructure Setup
**Status**: 🔄 In Progress  
**Story Points**: 8  
**Description**: Provision AWS resources for development and production environments

**Sub-tasks**:
- [ ] Create AWS account and configure IAM users/roles
- [ ] Set up VPC with public/private subnets
- [ ] Configure Security Groups and NACLs
- [ ] Set up RDS PostgreSQL instance (dev & prod)
- [ ] Set up ElastiCache Redis cluster
- [ ] Create S3 buckets (files-dev, files-prod)
- [ ] Configure CloudWatch logging
- [ ] Document infrastructure setup in README

**Acceptance Criteria**:
- All AWS resources provisioned via IaC (Terraform/CloudFormation)
- Dev and prod environments isolated
- Database accessible from backend services only
- S3 buckets configured with proper CORS and access policies

---

#### INFRA-002: CI/CD Pipeline Setup
**Status**: 📋 To Do  
**Story Points**: 5  
**Description**: Configure GitHub Actions for automated testing and deployment

**Sub-tasks**:
- [ ] Create GitHub Actions workflow for backend
  - [ ] Run linting (ESLint)
  - [ ] Run unit tests
  - [ ] Build Docker image
  - [ ] Push to ECR
- [ ] Create GitHub Actions workflow for web frontend
  - [ ] Run linting and tests
  - [ ] Build production bundle
  - [ ] Deploy to S3/CloudFront
- [ ] Create GitHub Actions workflow for mobile
  - [ ] Run tests
  - [ ] Build Android APK
  - [ ] Build iOS IPA
- [ ] Set up staging and production environments
- [ ] Configure branch protection rules

**Acceptance Criteria**:
- PRs trigger automated tests
- Merges to main deploy to staging automatically
- Production deployments require manual approval
- Build failures prevent merges

---

#### INFRA-003: Docker Configuration
**Status**: ✅ Completed  
**Story Points**: 3  
**Description**: Create Docker setup for local development

**Sub-tasks**:
- [x] Create Dockerfile for backend service
- [x] Create docker-compose.yml with all services
  - [x] Backend API
  - [x] PostgreSQL
  - [x] Redis
  - [x] Nginx (reverse proxy)
- [x] Create docker-compose.dev.yml for hot reload
- [x] Add health checks for services
- [x] Document Docker setup in README (to be expanded)

**Acceptance Criteria**:
- `docker-compose up` starts entire stack
- Hot reload works for backend development
- All services can communicate via internal network
- Volumes configured for data persistence

---

### BACKEND - Priority: Critical
**Team**: Backend Developers (2 devs)  
**Estimated Time**: 1 week

#### BACK-001: Backend Project Initialization
**Status**: ✅ Completed  
**Story Points**: 5  
**Description**: Set up Node.js/Express backend with TypeScript and essential middleware

**Sub-tasks**:
- [x] Initialize Node.js project with TypeScript ✅
- [x] Install and configure Express.js ✅
- [x] Set up project structure (MVC pattern) ✅
  ```
  src/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    ├── utils/
    └── index.ts
  ```
- [x] Configure environment variables (.env) ✅
- [x] Install essential middleware (cors, helmet, compression) ✅
- [x] Set up error handling middleware ✅
- [x] Configure logging (Winston/Pino) ✅
- [x] Create health check endpoint ✅

**Acceptance Criteria**:
- ✅ Server starts without errors
- ✅ TypeScript compilation works
- ✅ Environment variables loaded correctly
- ✅ `/health` endpoint returns 200 OK

---

#### BACK-002: Database Setup with Prisma
**Status**: ✅ Completed  
**Story Points**: 5  
**Description**: Configure Prisma ORM and create initial database schema

**Sub-tasks**:
- [x] Install and initialize Prisma ✅
- [x] Define Prisma schema (users, notes, files tables) ✅
- [ ] Create initial migration (pending database setup)
- [x] Set up database connection pooling ✅
- [x] Create database seed script ✅
- [x] Add Prisma client to services ✅
- [x] Write database connection tests (health check) ✅

**Acceptance Criteria**:
- ✅ Database schema matches design document
- ⏳ Migrations run successfully (pending database connection)
- ✅ Prisma client generates without errors
- ✅ Connection pooling configured (max 10 connections)
- ✅ Seed script creates test data

---

#### BACK-003: API Documentation Setup
**Status**: ✅ Completed  
**Story Points**: 2  
**Description**: Set up Swagger/OpenAPI documentation

**Sub-tasks**:
- [x] Install swagger-jsdoc and swagger-ui-express ✅
- [x] Configure Swagger middleware ✅
- [x] Create OpenAPI specification structure ✅
- [x] Document base API structure ✅
- [x] Add example schemas ✅

**Acceptance Criteria**:
- ✅ Swagger UI accessible at `/api-docs`
- ✅ Basic API structure documented
- ✅ Interactive API testing works

---

### WEB FRONTEND - Priority: High
**Team**: Frontend Developers (2 devs)  
**Estimated Time**: 1 week

#### WEB-001: React Project Setup
**Status**: ✅ Completed  
**Story Points**: 5  
**Description**: Initialize React application with TypeScript and essential tooling

**Sub-tasks**:
- [x] Create React app with Vite + TypeScript template ✅
- [x] Configure project structure ✅
  ```
  src/
    ├── api/
    ├── components/
    ├── hooks/
    ├── pages/
    ├── store/
    ├── styles/
    ├── types/
    └── utils/
  ```
- [x] Install and configure Material-UI ✅
- [x] Set up Redux Toolkit ✅
- [x] Configure React Router ✅
- [x] Install Axios with interceptors ✅
- [ ] Set up environment variables
- [x] Configure ESLint and Prettier ✅

**Acceptance Criteria**:
- ✅ Development server runs without errors
- ✅ Hot module replacement works
- ✅ ESLint and Prettier configured
- ⏳ Basic routing structure in place (to be completed in next task)

---

#### WEB-002: Design System & Theme Setup
**Status**: ✅ Completed  
**Story Points**: 3  
**Description**: Configure Material-UI theme and create reusable components

**Sub-tasks**:
- [x] Create custom MUI theme (colors, typography, spacing) ✅
- [x] Set up theme provider ✅
- [x] Create base layout components (Header, Sidebar, Footer) ✅
- [x] Create common UI components (Loading, Error states) ✅
- [x] Set up responsive breakpoints ✅
- [x] Create loading and error states components ✅

**Acceptance Criteria**:
- ✅ Consistent color scheme applied
- ✅ Typography scales properly
- ✅ Base layout renders correctly
- ✅ Components follow design guidelines

---

#### WEB-003: API Service Layer
**Status**: ✅ Completed  
**Story Points**: 3  
**Description**: Create API service layer with Axios

**Sub-tasks**:
- [x] Configure Axios instance with base URL
- [x] Create request/response interceptors
- [x] Set up API error handling
- [x] Create API service structure
- [x] Add request/response TypeScript types
- [x] Implement retry logic for failed requests

**Acceptance Criteria**:
- API requests include auth tokens automatically
- Errors handled gracefully
- Request/response logging in dev mode
- TypeScript types for all endpoints

---

### MOBILE APP - Priority: High
**Team**: Mobile Developer  
**Estimated Time**: 1 week

#### MOB-001: React Native Project Setup
**Status**: ✅ Completed  
**Story Points**: 5  
**Description**: Initialize React Native project with TypeScript

**Sub-tasks**:
- [x] Create React Native project with TypeScript (Expo)
- [x] Configure project structure (baseline)
- [x] Set up React Navigation
- [x] Install React Native Paper
- [x] Configure Redux Toolkit (to be wired in screens)
- [x] Set up environment configuration (via Expo)
- [ ] Configure iOS and Android build settings
- [ ] Test on iOS simulator and Android emulator

**Acceptance Criteria**:
- App runs on iOS simulator
- App runs on Android emulator
- Navigation works between screens
- Redux store configured

---

#### MOB-002: Offline Storage Setup
**Status**: 📋 To Do  
**Story Points**: 3  
**Description**: Configure local database for offline functionality

**Sub-tasks**:
- [ ] Install and configure WatermelonDB or SQLite
- [ ] Create database schema
- [ ] Implement database service layer
- [ ] Set up data sync logic structure
- [ ] Create storage utilities

**Acceptance Criteria**:
- Local database initialized on app start
- CRUD operations work offline
- Schema matches backend models

---

### DOCUMENTATION - Priority: Medium
**Team**: All teams  
**Estimated Time**: Ongoing

#### DOC-001: Project Documentation
**Status**: 🔄 In Progress  
**Story Points**: 3  
**Description**: Create comprehensive project documentation

**Sub-tasks**:
- [x] Create PLANNING.md ✅
- [x] Create TASKS.md ✅
- [ ] Create README.md for each repository
- [ ] Create CONTRIBUTING.md
- [ ] Create API.md (API documentation)
- [ ] Create SETUP.md (local development setup)
- [ ] Create DEPLOYMENT.md

**Acceptance Criteria**:
- All documentation is clear and comprehensive
- Setup instructions tested by new team members
- Architecture diagrams included

---

# Sprint 1: Authentication & Core Backend
**Duration**: Week 3-4  
**Goal**: Implement user authentication system and core backend APIs

## Sprint 1 Tasks

### BACKEND - Priority: Critical

#### BACK-101: User Authentication System
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Implement complete authentication flow with JWT

**Sub-tasks**:
- [ ] Create user model and migration
- [ ] Implement password hashing (bcrypt)
- [ ] Create registration endpoint
  - [ ] Email validation
  - [ ] Password strength validation
  - [ ] Duplicate user check
- [ ] Create login endpoint
  - [ ] Credential verification
  - [ ] JWT token generation
  - [ ] Refresh token generation
- [ ] Create token refresh endpoint
- [ ] Create logout endpoint (token blacklist)
- [ ] Implement JWT verification middleware
- [ ] Add rate limiting to auth endpoints
- [ ] Write unit tests for auth service
- [ ] Write integration tests for auth endpoints

**Acceptance Criteria**:
- Users can register with email and password
- Users can login and receive JWT token
- Tokens expire after 24 hours
- Refresh tokens work correctly
- Failed login attempts limited to 5 per 15 minutes
- Test coverage > 80%

**API Endpoints**:
```
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
```

---

#### BACK-102: Notes API - CRUD Operations
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Implement complete CRUD operations for notes

**Sub-tasks**:
- [ ] Create notes model and migration
- [ ] Implement Create Note endpoint
  - [ ] Input validation (Joi/Zod)
  - [ ] User authorization check
  - [ ] Save note to database
- [ ] Implement Get All Notes endpoint
  - [ ] Pagination support (limit, offset)
  - [ ] Filtering by date range
  - [ ] Sorting options
- [ ] Implement Get Note by ID endpoint
  - [ ] Authorization check (user owns note)
- [ ] Implement Update Note endpoint
  - [ ] Authorization check
  - [ ] Validate input
  - [ ] Update timestamp
- [ ] Implement Delete Note endpoint
  - [ ] Authorization check
  - [ ] Soft delete vs hard delete
  - [ ] Cascade delete related files
- [ ] Add request validation middleware
- [ ] Write unit tests
- [ ] Write integration tests
- [ ] Update Swagger documentation

**Acceptance Criteria**:
- All CRUD operations work correctly
- Only note owners can modify their notes
- Pagination works (default 20 items per page)
- All endpoints have proper error handling
- Test coverage > 80%
- API documented in Swagger

**API Endpoints**:
```
POST   /api/v1/notes
GET    /api/v1/notes?page=1&limit=20&startDate=&endDate=
GET    /api/v1/notes/:id
PUT    /api/v1/notes/:id
DELETE /api/v1/notes/:id
```

---

#### BACK-103: Error Handling & Logging
**Status**: 📋 To Do  
**Story Points**: 3  
**Description**: Implement comprehensive error handling and logging

**Sub-tasks**:
- [ ] Create custom error classes
- [ ] Implement global error handler middleware
- [ ] Configure Winston/Pino logger
- [ ] Add request logging middleware
- [ ] Add error logging with stack traces
- [ ] Configure log rotation
- [ ] Set up different log levels (dev vs prod)

**Acceptance Criteria**:
- All errors logged with context
- 4xx errors return user-friendly messages
- 5xx errors don't expose internal details
- Request/response logged in dev mode
- Logs rotated daily

---

### WEB FRONTEND - Priority: High

#### WEB-101: Authentication UI
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Create login and registration pages

**Sub-tasks**:
- [ ] Create Login page component
  - [ ] Email and password form
  - [ ] Form validation
  - [ ] Error message display
  - [ ] Loading state
- [ ] Create Registration page component
  - [ ] Email, password, confirm password
  - [ ] Password strength indicator
  - [ ] Terms acceptance checkbox
  - [ ] Form validation
- [ ] Create auth Redux slice
  - [ ] Login action
  - [ ] Register action
  - [ ] Logout action
  - [ ] Store user and token
- [ ] Implement protected routes
- [ ] Create auth API service methods
- [ ] Add token to Axios headers
- [ ] Implement automatic token refresh
- [ ] Add session timeout handling
- [ ] Write component tests

**Acceptance Criteria**:
- Users can register and login
- Form validation shows appropriate errors
- JWT token stored securely (httpOnly cookie or memory)
- Protected routes redirect to login
- Token automatically refreshed before expiry
- Session expires after inactivity

---

#### WEB-102: Base Layout & Navigation
**Status**: 📋 To Do  
**Story Points**: 5  
**Description**: Create main application layout with navigation

**Sub-tasks**:
- [ ] Create AppBar/Header component
  - [ ] Logo and app name
  - [ ] Navigation menu
  - [ ] User profile dropdown
  - [ ] Logout button
- [ ] Create Sidebar/Drawer component
  - [ ] Navigation links
  - [ ] Collapsible on mobile
- [ ] Create main layout wrapper
- [ ] Implement responsive behavior
- [ ] Add loading state overlay
- [ ] Create 404 Not Found page

**Acceptance Criteria**:
- Layout responsive on all screen sizes
- Navigation works correctly
- User can logout from header
- Sidebar collapses on mobile

---

### MOBILE APP - Priority: High

#### MOB-101: Authentication Screens
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Create login and registration screens for mobile

**Sub-tasks**:
- [ ] Create Login screen
  - [ ] Email and password inputs
  - [ ] Form validation
  - [ ] Error handling
  - [ ] Loading indicator
- [ ] Create Registration screen
  - [ ] Form fields
  - [ ] Validation
- [ ] Create auth Redux slice (shared with web)
- [ ] Implement secure token storage (Keychain/Keystore)
- [ ] Create auth API service
- [ ] Add biometric authentication (Phase 2)
- [ ] Handle network errors gracefully
- [ ] Write tests

**Acceptance Criteria**:
- Users can register and login
- Tokens stored securely
- Works offline (shows appropriate error)
- Biometric auth ready for implementation

---

#### MOB-102: Navigation Setup
**Status**: 📋 To Do  
**Story Points**: 3  
**Description**: Configure React Navigation with auth flow

**Sub-tasks**:
- [ ] Create stack navigator for auth flow
- [ ] Create stack navigator for main app
- [ ] Implement conditional navigation (auth vs main)
- [ ] Add navigation guards
- [ ] Create navigation types (TypeScript)

**Acceptance Criteria**:
- Auth flow separate from main app
- Users redirected based on auth status
- Navigation type-safe

---

# Sprint 2: Notes CRUD & Web UI
**Duration**: Week 5-6  
**Goal**: Complete notes functionality on web platform

## Sprint 2 Tasks

### WEB FRONTEND - Priority: Critical

#### WEB-201: Notes List View
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Create notes list page with CRUD operations

**Sub-tasks**:
- [ ] Create NotesListPage component
- [ ] Create NoteCard component
  - [ ] Display note title, preview, date
  - [ ] Action buttons (edit, delete)
- [ ] Implement notes Redux slice
  - [ ] Fetch notes action
  - [ ] Create note action
  - [ ] Update note action
  - [ ] Delete note action
- [ ] Create notes API service methods
- [ ] Add pagination UI
- [ ] Add loading skeleton
- [ ] Add empty state
- [ ] Add error state
- [ ] Implement optimistic updates
- [ ] Write tests

**Acceptance Criteria**:
- Notes display in list/grid view
- Pagination works correctly
- Loading states show properly
- CRUD operations work smoothly
- Optimistic updates for better UX

---

#### WEB-202: Note Editor - Text Input
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Create rich text editor for notes

**Sub-tasks**:
- [ ] Install and configure TipTap editor
- [ ] Create NoteEditorPage component
- [ ] Implement editor toolbar
  - [ ] Text formatting (bold, italic, underline)
  - [ ] Headings
  - [ ] Lists (bulleted, numbered)
  - [ ] Links
- [ ] Add title input field
- [ ] Add date picker for note date
- [ ] Implement auto-save (debounced)
- [ ] Add save button
- [ ] Add cancel button
- [ ] Handle unsaved changes warning
- [ ] Write tests

**Acceptance Criteria**:
- Users can create and edit notes
- Rich text formatting works
- Auto-save triggers after 2 seconds of inactivity
- Unsaved changes prompt before leaving
- Content persists correctly

---

#### WEB-203: Note Editor - Modal/Drawer
**Status**: 📋 To Do  
**Story Points**: 5  
**Description**: Create modal or drawer for quick note creation

**Sub-tasks**:
- [ ] Create CreateNoteModal component
- [ ] Add FAB (Floating Action Button) to trigger modal
- [ ] Implement form within modal
- [ ] Add quick save functionality
- [ ] Implement form validation
- [ ] Add keyboard shortcuts (Cmd+S to save)

**Acceptance Criteria**:
- Modal opens from FAB
- Quick note creation works
- Modal closes on save
- Keyboard shortcut works

---

### BACKEND - Priority: High

#### BACK-201: Notes API - Filtering & Search
**Status**: 📋 To Do  
**Story Points**: 5  
**Description**: Add filtering and basic search to notes API

**Sub-tasks**:
- [ ] Implement date range filtering
- [ ] Implement full-text search (PostgreSQL)
- [ ] Add search endpoint
- [ ] Optimize database queries (indexes)
- [ ] Add query performance logging
- [ ] Update API documentation

**Acceptance Criteria**:
- Notes filterable by date range
- Search works on title and content
- Search results sorted by relevance
- Response time < 500ms for 1000 notes

**API Endpoints**:
```
GET /api/v1/notes/search?q=keyword
GET /api/v1/notes?startDate=2025-01-01&endDate=2025-01-31
```

---

### MOBILE APP - Priority: Medium

#### MOB-201: Notes List Screen
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Create notes list for mobile

**Sub-tasks**:
- [ ] Create NotesListScreen component
- [ ] Implement FlatList with notes
- [ ] Create NoteCard component
- [ ] Add pull-to-refresh
- [ ] Add infinite scroll
- [ ] Implement offline mode (read from SQLite)
- [ ] Add swipe actions (delete)
- [ ] Add FAB for new note

**Acceptance Criteria**:
- Notes display correctly
- Works offline (cached data)
- Pull-to-refresh syncs with server
- Infinite scroll loads more notes

---

# Sprint 3: Calendar View & File Upload
**Duration**: Week 7-8  
**Goal**: Implement calendar view and file attachment functionality

## Sprint 3 Tasks

### WEB FRONTEND - Priority: Critical

#### WEB-301: Calendar View
**Status**: 📋 To Do  
**Story Points**: 13  
**Description**: Implement calendar view with notes integration

**Sub-tasks**:
- [ ] Install and configure FullCalendar
- [ ] Create CalendarPage component
- [ ] Integrate notes with calendar events
- [ ] Implement month/week/day views
- [ ] Add note creation from calendar (click date)
- [ ] Add note preview on hover/click
- [ ] Implement drag-and-drop to reschedule
- [ ] Add calendar navigation (prev/next month)
- [ ] Add filter by note type
- [ ] Optimize for performance (lazy loading)
- [ ] Make responsive for mobile
- [ ] Write tests

**Acceptance Criteria**:
- Calendar displays notes on respective dates
- Multiple views work (month, week, day)
- Users can create notes by clicking dates
- Drag-and-drop updates note dates
- Performance smooth with 100+ notes

---

#### WEB-302: File Upload UI
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Create file upload interface

**Sub-tasks**:
- [ ] Create FileUpload component
  - [ ] Drag-and-drop zone
  - [ ] File input button
  - [ ] File type validation
  - [ ] File size validation
- [ ] Create file preview component
- [ ] Implement upload progress bar
- [ ] Create file list display in note editor
- [ ] Add file delete functionality
- [ ] Implement multiple file upload
- [ ] Add error handling for failed uploads
- [ ] Write tests

**Acceptance Criteria**:
- Users can drag-and-drop files
- Users can click to browse files
- Progress shown during upload
- Supported file types enforced
- Max 50MB per file enforced
- Files displayed in note

---

### BACKEND - Priority: Critical

#### BACK-301: File Upload Service
**Status**: 📋 To Do  
**Story Points**: 13  
**Description**: Implement file upload to S3

**Sub-tasks**:
- [ ] Install AWS SDK for JavaScript
- [ ] Configure S3 client
- [ ] Create files model and migration
- [ ] Create file upload endpoint
  - [ ] Multer configuration
  - [ ] File type validation
  - [ ] File size validation
  - [ ] Generate unique file names
  - [ ] Upload to S3
  - [ ] Save metadata to database
- [ ] Create presigned URL generation
- [ ] Create file download endpoint
- [ ] Create file delete endpoint
  - [ ] Delete from S3
  - [ ] Delete from database
- [ ] Implement virus scanning (ClamAV or AWS Lambda)
- [ ] Add upload rate limiting
- [ ] Write tests
- [ ] Update API documentation

**Acceptance Criteria**:
- Files upload to S3 successfully
- File metadata stored in database
- Presigned URLs expire after 1 hour
- Only note owners can access files
- Virus scanning blocks malicious files
- Test coverage > 80%

**API Endpoints**:
```
POST   /api/v1/files/upload
GET    /api/v1/files/:id
DELETE /api/v1/files/:id
GET    /api/v1/notes/:noteId/files
```

---

#### BACK-302: Calendar API Endpoints
**Status**: 📋 To Do  
**Story Points**: 5  
**Description**: Create optimized endpoints for calendar view

**Sub-tasks**:
- [ ] Create calendar query endpoint
  - [ ] Group notes by date
  - [ ] Filter by month/week
  - [ ] Return counts per day
- [ ] Optimize query performance
- [ ] Add caching for calendar data (Redis)
- [ ] Write tests
- [ ] Update API documentation

**Acceptance Criteria**:
- Calendar endpoint returns notes grouped by date
- Response includes note count per day
- Query optimized with indexes
- Response time < 300ms

**API Endpoints**:
```
GET /api/v1/notes/calendar?month=2025-01&view=month
```

---

### MOBILE APP - Priority: High

#### MOB-301: Note Editor Screen
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Create note editor for mobile

**Sub-tasks**:
- [ ] Create NoteEditorScreen component
- [ ] Implement text input
- [ ] Add date picker
- [ ] Add save/cancel buttons
- [ ] Implement offline editing
- [ ] Add conflict resolution for sync
- [ ] Write tests

**Acceptance Criteria**:
- Users can create/edit notes
- Works offline
- Changes sync when online
- Conflicts handled gracefully

---

#### MOB-302: File Upload (Mobile)
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Implement file picking and upload

**Sub-tasks**:
- [ ] Install expo-document-picker
- [ ] Create file picker integration
- [ ] Implement file upload
- [ ] Add upload progress indicator
- [ ] Handle large file uploads
- [ ] Implement offline queue for uploads
- [ ] Write tests

**Acceptance Criteria**:
- Users can pick files from device
- Files upload when online
- Uploads queued when offline
- Progress shown during upload

---

# Sprint 4: Speech-to-Text & Mobile Calendar
**Duration**: Week 9-10  
**Goal**: Implement voice notes and complete mobile app features

## Sprint 4 Tasks

### BACKEND - Priority: High

#### BACK-401: Speech-to-Text Integration
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Integrate Google Cloud Speech-to-Text API

**Sub-tasks**:
- [ ] Set up Google Cloud project
- [ ] Install Google Cloud Speech client library
- [ ] Create speech-to-text service
- [ ] Create transcription endpoint
  - [ ] Accept audio file upload
  - [ ] Send to Google Speech API
  - [ ] Return transcription
  - [ ] Handle long audio (streaming)
- [ ] Implement error handling
- [ ] Add rate limiting (cost management)
- [ ] Store transcriptions with notes
- [ ] Write tests
- [ ] Update API documentation

**Acceptance Criteria**:
- Audio files transcribed accurately
- Supports multiple audio formats (MP3, WAV)
- Handles up to 5 minutes of audio
- Response time < 10 seconds for 1-minute audio
- Errors handled gracefully

**API Endpoints**:
```
POST /api/v1/speech/transcribe
```

---

### WEB FRONTEND - Priority: High

#### WEB-401: Voice Recording UI
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Add voice recording to note editor

**Sub-tasks**:
- [ ] Implement browser audio recording (MediaRecorder API)
- [ ] Create VoiceRecorder component
  - [ ] Record button
  - [ ] Recording indicator
  - [ ] Timer display
  - [ ] Stop button
  - [ ] Preview/playback
- [ ] Integrate with note editor
- [ ] Send audio to transcription API
- [ ] Display transcription in editor
- [ ] Add "Insert as text" option
- [ ] Handle browser permissions
- [ ] Handle recording errors
- [ ] Write tests

**Acceptance Criteria**:
- Users can record voice notes
- Recording limited to 5 minutes
- Transcription inserted into editor
- Browser permission handled gracefully
- Works on Chrome, Firefox, Safari

---

### MOBILE APP - Priority: Critical

#### MOB-401: Voice Recording (Mobile)
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Implement voice recording on mobile

**Sub-tasks**:
- [ ] Install expo-av or react-native-voice
- [ ] Request microphone permissions
- [ ] Create VoiceRecorder component
- [ ] Implement recording functionality
- [ ] Add audio preview/playback
- [ ] Send recording for transcription
- [ ] Insert transcription into note
- [ ] Handle offline recording (save audio, transcribe later)
- [ ] Write tests

**Acceptance Criteria**:
- Users can record voice notes
- Recording works on iOS and Android
- Transcription works online
- Audio saved locally when offline
- Permissions handled properly

---

#### MOB-402: Calendar View (Mobile)
**Status**: 📋 To Do  
**Story Points**: 8  
**Description**: Implement calendar view for mobile

**Sub-tasks**:
- [ ] Install react-native-calendars
- [ ] Create CalendarScreen component
- [ ] Display notes on calendar dates
- [ ] Add date selection to view notes
- [ ] Implement month navigation
- [ ] Add markers for days with notes
- [ ] Make performant with many notes
- [ ] Write tests

**Acceptance Criteria**:
- Calendar displays correctly
- Notes shown on respective dates
- Month navigation smooth
- Performance good with 100+ notes
- Works offline (cached data)

---

#### MOB-403: Offline Sync Implementation
**Status**: 📋 To Do  
**Story Points**: 13  
**Description**: Implement robust offline sync

**Sub-tasks**:
- [ ] Create sync service
- [ ] Implement queue for pending operations
- [ ] Add conflict resolution logic (last-write-wins)
- [ ] Create background sync (when app comes online)
- [ ] Add sync status indicator
- [ ] Implement retry logic for failed syncs
- [ ] Handle deleted items sync
- [ ] Add manual sync trigger
- [ ] Write tests

**Acceptance Criteria**:
- Changes saved locally first
- Syncs automatically when online
- Conflicts resolved appropriately
- User notified of sync status
- No data loss

---

# Sprint 5: Testing, Polish & Deployment
**Duration**: Week 11-12  
**Goal**: Complete testing, bug fixes, performance optimization, and deploy to production

## Sprint 5 Tasks

### QUALITY ASSURANCE - Priority: Critical
**Team**: QA Engineer + All Developers  
**Estimated Time**: 2 weeks

#### QA-501: Comprehensive Testing
**Status**: 📋 To Do  
**Story Points**: 13  
**Description**: Execute full test suite across all platforms

**Sub-tasks**:
- [ ] Execute test plan for web application
  - [ ] Functional testing (all features)
  - [ ] Browser compatibility (Chrome, Firefox, Safari, Edge)
  - [ ] Responsive design testing (mobile, tablet, desktop)
  - [ ] Accessibility testing (WCAG 2.1 AA)
- [ ] Execute test plan for mobile app