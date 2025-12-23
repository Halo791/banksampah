# **App Name**: Junrejo Smart Sampah

## Core Features:

- IoT Energy Monitoring: Real-time monitoring of battery voltage, current, power, SOC, and temperature via ESP32 sensors, displayed on a dashboard using MQTT/WebSocket.
- Bank Sampah Management: Manage member data, record waste transactions (type, weight, value), and convert waste to balance/savings using a MySQL database.
- Smart Energy Dashboard: Dashboard displaying real-time and historical battery energy graphs, energy availability indicators, and IoT device status, providing at-a-glance insights into smart energy infrastructure. Chart generation will be accomplished using the ApexCharts library.
- User Role Management: Secure role-based access control for Admin Desa, Pengelola Bank Sampah, and Operator Lapangan, ensuring data privacy and access control. A username/password mechanism for login to each role will be managed.
- Battery Health Prediction: Leverage historical battery data and environmental factors (temperature, charging/discharging patterns) as inputs to an AI tool to predict battery health and provide early warnings of potential issues.
- Geospatial Device Mapping: A map of the village shows where the IoT sensor devices are currently deployed. The user can filter by device type.
- Automated Report Generation: Generate periodic reports on waste management and energy usage to guide policy and sustainability practices. These reports will be made available for download in a format suitable for distribution among stakeholders.

## Style Guidelines:

- Primary color: Forest green (#388E3C) to symbolize environmental sustainability and growth, reflecting the goals of the smart village project.
- Background color: Light green (#E8F5E9), a muted, desaturated version of the primary color, creating a calm and inviting atmosphere.
- Accent color: Warm yellow (#FDD835) to highlight interactive elements and critical data, providing visual cues that draw the user's attention to essential information.
- Body and headline font: 'PT Sans', a humanist sans-serif, which combines a modern look and a little warmth or personality; suitable for headlines or body text.
- Use clear, universally understandable icons that are suitable for use in the Indonesian language, representing concepts like energy, waste, and management.
- Design a responsive and intuitive dashboard layout suitable for both desktop and mobile devices, using a card-based interface to present information clearly.
- Incorporate subtle transitions and animations to enhance user interaction and provide visual feedback, making the application more engaging without being distracting.