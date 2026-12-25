# PowerBI Dashboard Portal

A React-based dashboard portal that displays multiple PowerBI reports with tab navigation.

## Features

- Multiple PowerBI dashboards in one place
- Tab navigation to switch between reports
- Responsive design
- Data auto-refreshes based on PowerBI schedule (configured to 60 minutes in PowerBI)
- Modern, clean UI with gradient background

## Dashboards Included

1. **AI Server Dashboard - CSP Accounts** - GPU availability, caseload metrics, backlog information
2. **SpaceXSI Dashboard** - Additional site metrics
3. **Whales Case Volume by Site** - Case volume tracking by location

## Deployment to Hostinger

### Option 1: Using Hostinger's Node.js App

1. Upload all files to your Hostinger Node.js app
2. Hostinger will automatically run `npm install` and build the app
3. The app will be available at your domain

### Option 2: Manual Build and Deploy

1. Install dependencies locally:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Upload the `dist` folder to Hostinger's public_html directory

## Configuration

To add more PowerBI dashboards, edit `src/App.jsx` and add entries to the `dashboards` array:

```javascript
{
  id: 'unique-id',
  title: 'Dashboard Name',
  url: 'https://app.powerbi.com/reportEmbed?...'
}
```

## Data Refresh

The dashboards auto-refresh based on your PowerBI dataset refresh schedule. To set it to 60 minutes:

1. Go to your PowerBI workspace
2. Select the dataset
3. Configure refresh schedule to 60 minutes

## Tech Stack

- React 18
- Vite
- CSS3 with modern features
