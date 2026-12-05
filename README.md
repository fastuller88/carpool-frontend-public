<p align="center">
  <img src="docs/assets/kombicar-logo.png" alt="Kombicar" width="360">
</p>

# Carpool Frontend

**The web experience for shared journeys, parcel delivery, and communication between travelers.**

Carpool, branded **Kombicar** in the application, brings together drivers publishing journeys and people looking for a ride or a way to send a parcel. It covers trip planning, route discovery, booking requests, participant conversations, and reputation within one web application.

Built by **Johnatan Astudillo** as part of his work creating and evolving transport products.

[Backend](https://github.com/fastuller88/carpool-backend-public)

## Origins and product evolution

Carpool is an independent shared-travel and parcel-delivery product. It evolved from the transport foundation I developed for **Tururuta**. Both products needed to represent journeys, route segments, schedules, capacity, and reservations, so I reused those existing capabilities while adapting the business workflows to a different operating model.

That foundation provided a starting point for a product centered on coordination between drivers and passengers: individual trip offers, passenger travel requests, driver proposals, automatic or approval-based bookings, chat, and reputation. The connection to Tururuta explains the product's origins and reused concepts; it does not place Carpool inside the Tururuta–BuscarFly platform.

For context on that earlier system, see [Transport Platform](https://github.com/fastuller88/transport-platform).

The original vocabulary remains visible in the source: `company` also represents a participant profile, while `tour` and `track` describe a journey and a bookable segment.


## Product experience

| Journey | What the interface provides |
| --- | --- |
| Publish a trip | Choose departure and arrival locations, intermediate stops, date, time, capacity, prices, meeting arrangements, and booking preferences. |
| Find a ride | Search by route and date, inspect available segments, and filter results. |
| Request a journey | Publish a travel need and receive proposals from drivers with matching journeys. |
| Book places | Select available places and submit an automatic booking or a request requiring the driver's response. |
| Send parcels | Use a dedicated booking flow for boxes and document envelopes, with their own capacity and pricing. |
| Coordinate with participants | Exchange chat messages and receive booking-related notifications. |
| Build a profile | Manage preferences, verification requests, and ratings from other participants. |
| Contribute | Access a separate donation flow integrated with PayPhone. |

## How the components connect

```mermaid
flowchart LR
    People[Drivers and passengers] --> Web[Carpool web application]
    Web -->|HTTP requests| API[Carpool backend]
    API --> DB[(MongoDB)]
    Web <-->|Trip and chat events| Socket[Socket.IO on the backend]
    Web --> Maps[Maps and route services]
    Web --> Donations[PayPhone donation flow]
```

The interface uses Vue components for the screens, Vue Router for navigation, Vuex for shared state, and Axios for API calls. Trip construction also happens in the client: the publishing assistant assembles stops, route combinations, durations, and pricing data before submitting the journey to the backend.

The frontend and backend should therefore be read together to understand the original business behavior.

## Chat and real-time availability

Chat is a core part of participant coordination. The interface sends conversation updates to the backend over HTTP, then uses Socket.IO to notify the corresponding conversation room. Messages are persisted by the backend; socket events provide the live update channel.

Availability uses a separate real-time flow. Participants viewing the same journey join its room and receive seat-change events so the interface can refresh the shared view. Reservation state is maintained through the API and stored in the backend.

## Booking journey

```mermaid
sequenceDiagram
    participant P as Passenger
    participant W as Web application
    participant A as Backend
    participant D as Driver
    P->>W: Choose journey and places
    W->>A: Read availability and select places
    A-->>W: Reservation state
    W->>A: Submit booking details
    alt Automatic booking
        A-->>W: Valid booking
    else Driver approval required
        A-->>D: Booking request notification
        D->>A: Accept or reject through the interface
        A-->>W: Updated booking status
    end
```

Seat occupancy, the driver's response, and financial records are separate concepts in the original model. The donation integration is also separate from the journey-booking flow.

## Source guide

| Location | Responsibility |
| --- | --- |
| [`src/router/index.js`](src/router/index.js) | Screen routes and navigation structure. |
| [`src/store.js`](src/store.js) | Shared application state and actions. |
| [`src/components/admin/route`](src/components/admin/route) | Journey publication and management. |
| [`src/components/search`](src/components/search) | Discovery, requests, and search results. |
| [`src/components/booking`](src/components/booking) | Passenger and parcel booking interfaces. |
| [`src/components`](src/components) | Participant profiles, conversations, notifications, and other product screens. |
| [`src/main.js`](src/main.js) | Application initialization and shared integrations. |

## Detailed documentation

The documents below explain the original product beyond this overview, including rules assembled by the frontend and the adapted transport model.

- [Domain evolution and inherited vocabulary](docs/domain-evolution.md)
- [Participant workflows](docs/participant-workflows.md)
- [How the publishing assistant builds a journey](docs/journey-construction.md)
- [Frontend architecture and responsibility boundaries](docs/architecture.md)
- [Chat, notifications, and live availability](docs/realtime.md)
- [API consumption by source location](docs/api-consumption.md)
- [Screen and workflow map](docs/screen-map.md)
- [Behavior baseline for future modernization](docs/verification-plan.md)

- [Component diagrams and communication boundaries](docs/component-architecture.md)
- [End-to-end workflow sequence diagrams](docs/workflow-sequences.md)
- [External integrations and exchanged information](docs/integrations.md)
- [Build and deployment automation](docs/deployment.md)

## Technology

Vue 2 · Vue Router 3 · Vuex 3 · Vuetify 1 · Axios · Socket.IO Client 2 · Mapbox GL · Webpack 3

The repository defines `npm run dev`, `npm run build`, and `npm run lint`. A reproducible local setup is not yet documented or verified for this historical version.

## Place in the ecosystem

Android and iOS companion applications provide WebView access to the web product. The web frontend and backend contain the business workflows described here.

This README describes the original implementation. A future AI-assisted modernization will be documented separately, preserving the distinction between the original product and subsequent engineering work.

## Build and deployment automation

The original delivery workflow uses **GitHub Actions and a self-hosted runner** to install dependencies, compile the Vue application with Webpack, and publish the generated files to an **Nginx** directory.

```mermaid
flowchart LR
    Push["Push to main"] --> Runner["GitHub Actions: self-hosted runner"]
    Runner --> Build["Install dependencies and build with Webpack"]
    Build --> Deploy["Publish dist to Nginx directory"]
```

[Deployment architecture and execution sequence](docs/deployment.md) · [GitHub Actions workflow](.github/workflows/node.js.yml) · [Deployment script](package.json)

The guide explains the existing steps, host prerequisites, and configuration boundaries. Actions is disabled in this public publication copy. The preserved workflow documents historical deployment automation; it does not run automated tests.

## Configuration

See [isolated environment configuration](docs/configuration.md). This historical publication copy contains no working provider credentials.
