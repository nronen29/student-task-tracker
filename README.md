# Task Manager

A simple task tracking application built for students to manage their assignments and coursework. This project helps students stay organized with their academic workload by providing an easy way to track progress and deadlines.

## What it does

This application allows students to:
- Add assignments with due dates and priority levels
- Track progress on each assignment
- Organize tasks by subject/course
- See which assignments are coming due soon
- Get a quick overview of their workload

## Features

- **Priority levels**: Mark assignments as high, medium, or low priority
- **Subject organization**: Group tasks by course (Math, History, Computer Science, etc.)
- **Progress tracking**: Update how much of each assignment you've completed
- **Deadline warnings**: Visual indicators for overdue and urgent assignments
- **Statistics**: See your active tasks, high priority items, and average progress

## Getting started

To run this application locally:

```bash
npm install
npm start
```

The app will open at `http://localhost:4200/`

## How to use

1. Select a student from the sidebar
2. Click "Add Assignment" to create a new task
3. Fill in the assignment details (title, subject, due date, priority)
4. Use the progress slider to update completion status
5. Click "Mark Complete" when finished

## Project structure

The application is organized into several components:
- `tasks/` - Main task management functionality
- `user/` - User selection interface
- `header/` - Application header and branding
- `new-task/` - Form for adding new assignments

## Technical details

Built with Angular 17 and TypeScript. Uses standalone components and modern Angular features like control flow syntax.

## Development

This was created as a learning project to practice Angular development and explore modern UI design patterns. The focus was on creating a clean, functional interface that students would actually want to use.

## Future improvements

Some ideas for expanding this project:
- Calendar view for deadlines
- Email reminders for due dates
- Export functionality for task lists
- Mobile app version
- Integration with school management systems

---

*This project was generated with Angular CLI version 17.1.2*