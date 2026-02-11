# Nomi Planner - Testing Checklist

## Testing Guide
This document provides a comprehensive testing checklist for the Nomi Planner application.

### Prerequisites
- Dev server running: `npm run dev` in `nomi-planner-app/` directory
- Supabase database configured and running
- Browser: Chrome, Firefox, or Safari (latest versions)

---

## 1. Authentication Flow

### Registration
- [ ] Open http://localhost:5173
- [ ] Click "Register" or navigate to registration
- [ ] Enter email and password
- [ ] Verify successful registration and automatic login
- [ ] Check that user is redirected to calendar view

### Login
- [ ] Logout if currently logged in
- [ ] Navigate to login page
- [ ] Enter valid credentials
- [ ] Verify successful login
- [ ] Verify redirect to calendar

### Session Persistence
- [ ] Login to the application
- [ ] Refresh the page (F5)
- [ ] Verify user remains logged in
- [ ] Close and reopen browser tab
- [ ] Verify session persists

### Logout
- [ ] Click logout button
- [ ] Verify redirect to login page
- [ ] Try accessing protected routes
- [ ] Verify redirect back to login

---

## 2. Clients Management

### Create Client
- [ ] Navigate to "Clients" tab
- [ ] Click "+ New Client" button
- [ ] Fill in client information:
  - Name (required)
  - Email (optional)
  - Phone (optional)
  - Company (optional)
  - Notes (optional)
  - Color (select from color picker)
- [ ] Click "Create" or "Save"
- [ ] Verify client appears in clients list
- [ ] Verify toast notification appears

### Edit Client
- [ ] Click on an existing client card
- [ ] Modify client information
- [ ] Click "Save"
- [ ] Verify changes are reflected
- [ ] Verify toast notification

### View Clients
- [ ] Check that all clients are displayed
- [ ] Verify color coding on left border
- [ ] Verify project count is displayed
- [ ] Check that email and phone badges appear

### Delete Client
- [ ] Open client modal
- [ ] Click "Delete" button
- [ ] Verify confirmation prompt
- [ ] Confirm deletion
- [ ] Verify client is removed from list
- [ ] Verify toast notification

---

## 3. Projects Management

### Create Project
- [ ] Navigate to "Projects" tab
- [ ] Click "+ New Project" button
- [ ] Fill in project information:
  - Name (required)
  - Client (select from dropdown - required)
  - Type (Fixed/Hourly)
  - Hours budget
  - Rate (per hour)
  - Deadline (date picker)
  - Notes (optional)
  - Color (select from color picker)
- [ ] Click "Create" or "Save"
- [ ] Verify project appears in projects list
- [ ] Verify client name is displayed
- [ ] Verify toast notification

### Edit Project
- [ ] Click on an existing project card
- [ ] Modify project information
- [ ] Click "Save"
- [ ] Verify changes are reflected
- [ ] Verify toast notification

### View Projects
- [ ] Check that all projects are displayed
- [ ] Verify color coding on left border
- [ ] Verify client name appears
- [ ] Check hours budget and rate display
- [ ] Verify deadline is shown (if set)

### Delete Project
- [ ] Open project modal
- [ ] Click "Delete" button
- [ ] Verify confirmation prompt
- [ ] Confirm deletion
- [ ] Verify project is removed
- [ ] Verify associated blocks are also deleted (cascade)
- [ ] Verify toast notification

---

## 4. Calendar & Time Blocks

### Calendar Navigation
- [ ] Navigate to "Calendar" tab (should be default)
- [ ] Verify current week is displayed
- [ ] Click "Today" button - verify jump to current week
- [ ] Click "‹" (previous) button - verify week moves back
- [ ] Click "›" (next) button - verify week moves forward
- [ ] Verify week date range updates in header

### Current Day Highlighting
- [ ] Check that today's column has purple/primary background
- [ ] Verify current time indicator appears (red line with dot)
- [ ] Wait a minute and verify indicator updates position

### Drag Project to Create Block
- [ ] Ensure at least one project exists
- [ ] Find project in right sidebar
- [ ] Drag project card to a calendar cell
- [ ] Release mouse to drop
- [ ] Verify new time block appears
- [ ] Verify block shows:
  - Project name
  - Default 1 hour duration
  - Correct date and time
- [ ] Verify toast notification

### Move Existing Block (Drag)
- [ ] Click and drag an existing time block
- [ ] Move to a different time slot
- [ ] Release mouse
- [ ] Verify block updates position
- [ ] Verify database updates (check by refreshing page)
- [ ] Verify toast notification

### Resize Block
- [ ] Hover over bottom edge of a time block
- [ ] Verify resize handle appears (white bar)
- [ ] Click and drag bottom edge down to increase duration
- [ ] Verify duration updates in real-time (displays "Xh")
- [ ] Release mouse
- [ ] Verify duration snaps to 0.5 hour increments
- [ ] Try dragging up to decrease duration
- [ ] Verify minimum duration is 0.5 hours
- [ ] Verify maximum duration is 8 hours
- [ ] Verify toast notification after resize

### Click Block to Edit
- [ ] Click on a time block (not on resize handle)
- [ ] Verify modal opens
- [ ] Verify modal displays:
  - Project name and client
  - Current date (read-only)
  - Start time dropdown
  - Duration dropdown
  - Description text area
  - "Mark Done" / "✓ Done" button
  - Delete button
  - Save and Cancel buttons

### Edit Block Details
- [ ] Open block edit modal
- [ ] Change start time
- [ ] Change duration
- [ ] Add/edit description
- [ ] Click "Save"
- [ ] Verify modal closes
- [ ] Verify block updates on calendar
- [ ] Verify toast notification

### Mark Block as Done
- [ ] Open block edit modal
- [ ] Click "Mark Done" button
- [ ] Verify button changes to "✓ Done" with green background
- [ ] Close modal (or save)
- [ ] Verify block appearance changes:
  - Lower opacity (0.6)
  - Line-through text
  - Checkmark badge in top-right corner
- [ ] Click block again and toggle back to not done
- [ ] Verify appearance reverts

### Delete Block
- [ ] Open block edit modal
- [ ] Click "Delete" button
- [ ] Verify browser confirmation dialog
- [ ] Confirm deletion
- [ ] Verify modal closes
- [ ] Verify block disappears from calendar
- [ ] Verify toast notification

### Drag Prevention During Resize
- [ ] Start resizing a block
- [ ] While resizing, try to drag the block
- [ ] Verify block does not drag (resize takes priority)
- [ ] Complete resize
- [ ] Verify block can now be dragged normally

### Click Prevention During Drag
- [ ] Start dragging a block
- [ ] Complete the drag
- [ ] Verify edit modal does NOT open
- [ ] Click the block normally
- [ ] Verify edit modal opens

---

## 5. Visual & UX Features

### Drag Overlay
- [ ] Drag an existing block
- [ ] Verify custom drag overlay appears (not the block itself)
- [ ] Verify overlay shows:
  - Project name
  - Duration
  - Description (if present)
- [ ] Verify overlay has purple background

### Hover States
- [ ] Hover over calendar cells
- [ ] Verify subtle background color change
- [ ] Hover over time blocks
- [ ] Verify shadow increases (hover:shadow-lg)
- [ ] Hover over buttons
- [ ] Verify transform/color changes

### Completion Badge
- [ ] Mark a block as done
- [ ] Verify checkmark badge appears in top-right of block
- [ ] Verify badge has white background with opacity
- [ ] Verify "✓" checkmark icon is visible

### Current Time Indicator
- [ ] Check calendar during working hours (7 AM - 8 PM)
- [ ] Verify red horizontal line appears at current time
- [ ] Verify red dot appears on left side of line
- [ ] Verify indicator only appears in today's column
- [ ] Check that indicator is in correct position for current time

### Loading States
- [ ] On initial page load, check for loading indicators
- [ ] When creating/updating/deleting, verify button shows "Saving..." or "Deleting..." text
- [ ] Verify buttons are disabled during operations

### Toast Notifications
- [ ] Perform any CRUD operation (create, update, delete)
- [ ] Verify toast notification appears in corner
- [ ] Verify toast has appropriate message
- [ ] Verify toast auto-dismisses after a few seconds

---

## 6. Responsive Design

### Desktop (1920x1080)
- [ ] Verify calendar grid displays all 7 days
- [ ] Verify sidebar is visible and not cramped
- [ ] Verify modals are centered and appropriately sized

### Laptop (1366x768)
- [ ] Verify layout adapts
- [ ] Verify all content is accessible
- [ ] Verify no horizontal scroll

### Tablet (768x1024)
- [ ] Verify calendar remains usable
- [ ] Check that drag and drop works with touch
- [ ] Verify modals scale appropriately

### Mobile (375x667)
- [ ] Verify layout stacks or scrolls horizontally
- [ ] Check tab navigation works
- [ ] Verify forms are usable
- [ ] Test touch interactions for drag/resize

---

## 7. Data Persistence & Sync

### Database Sync
- [ ] Create a client in one browser window
- [ ] Open another browser window/tab (same user)
- [ ] Verify data syncs automatically (may need refresh)
- [ ] Repeat for projects and blocks

### Page Refresh
- [ ] Create several blocks on calendar
- [ ] Refresh the page (F5)
- [ ] Verify all blocks remain
- [ ] Verify all data persists

### User Isolation (RLS)
- [ ] Create data with User A
- [ ] Logout and login as User B
- [ ] Verify User B cannot see User A's data
- [ ] Create data as User B
- [ ] Verify User A and User B have separate data

---

## 8. Edge Cases & Error Handling

### Empty States
- [ ] New user with no clients
- [ ] Verify "No clients yet" message in clients tab
- [ ] New user with no projects
- [ ] Verify "No projects yet" message in projects tab and calendar sidebar

### Form Validation
- [ ] Try creating client without name
- [ ] Verify validation error
- [ ] Try creating project without name or client
- [ ] Verify validation error

### Network Errors
- [ ] Disconnect from internet
- [ ] Try to create/update data
- [ ] Verify error toast appears
- [ ] Reconnect and verify operation can be retried

### Concurrent Operations
- [ ] Start dragging a block
- [ ] Quickly try to resize or click
- [ ] Verify no conflicts or errors occur
- [ ] Verify only one operation completes

---

## 9. Performance

### Calendar Rendering
- [ ] Create 20+ time blocks across the week
- [ ] Verify calendar renders smoothly
- [ ] Verify no lag when scrolling
- [ ] Verify drag and drop remains responsive

### Large Dataset
- [ ] Create 10+ clients
- [ ] Create 20+ projects
- [ ] Create 50+ time blocks
- [ ] Verify lists load quickly
- [ ] Verify no performance degradation

---

## 10. Browser Compatibility

### Chrome
- [ ] Test all features listed above
- [ ] Verify drag and drop works
- [ ] Verify modals display correctly

### Firefox
- [ ] Test all features listed above
- [ ] Verify drag and drop works
- [ ] Verify modals display correctly

### Safari
- [ ] Test all features listed above
- [ ] Verify drag and drop works
- [ ] Verify modals display correctly

---

## Known Limitations (Future Features)

The following features are planned but not yet implemented:
- Tasks UI (database structure exists)
- Reports and statistics
- Warnings system for deadlines and hour limits
- PDF/Excel export functionality
- Email notifications
- Real-time collaboration
- Mobile app

---

## Bug Reporting

If you encounter any issues during testing:
1. Note the exact steps to reproduce
2. Capture any error messages (check browser console)
3. Take screenshots if visual issues
4. Document expected vs actual behavior
5. Note browser and OS versions

---

## Test Results Summary

**Test Date:** _____________
**Tester:** _____________
**Browser:** _____________
**OS:** _____________

**Total Tests:** ______
**Passed:** ______
**Failed:** ______
**Blocked:** ______

**Critical Issues Found:**
1.
2.
3.

**Non-Critical Issues:**
1.
2.
3.

**Notes:**


---

## Acceptance Criteria

The application can be considered ready for deployment when:
- [ ] All authentication flows work correctly
- [ ] All CRUD operations complete successfully
- [ ] Calendar drag, drop, and resize work smoothly
- [ ] Block editing and deletion work correctly
- [ ] No critical bugs found
- [ ] Data persists correctly across sessions
- [ ] User data is properly isolated (RLS working)
- [ ] Toast notifications display appropriately
- [ ] UI is responsive on desktop and laptop
- [ ] Performance is acceptable with realistic data volumes
