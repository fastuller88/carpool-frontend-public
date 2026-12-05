# Frontend architecture and business responsibilities

The application uses Vue 2 components, Vue Router, Vuex, Axios, and Socket.IO Client. It provides both the participant interface and part of the original business workflow assembly.

```mermaid
flowchart TD
    Router[Router] --> Screens[Journey, search, booking, profile, chat screens]
    Screens <--> Store[Vuex and browser-held workflow state]
    Screens --> Assembly[Itinerary and booking payload construction]
    Assembly --> API[Axios HTTP calls to backend]
    Screens <--> Socket[Socket.IO rooms and events]
    Screens --> Maps[Mapping and route-time services]
```

## State and workflow assembly

The trip wizard collects data across screens and carries the draft route through browser-held state. Its final screen builds the itinerary, capacity unit, and pricing structures and submits them to the backend. The reservation interface separately assembles passenger details, amounts, and journey context for booking submission.

A route guard also initializes shared request authorization context and distinguishes public entry points from participant navigation. The HTTP interceptor handles loading-state bookkeeping; it should not be described as the complete authentication implementation.

## Boundaries

| Frontend work | Corresponding backend work |
| --- | --- |
| Gather stops and meeting locations | Store journey context and supporting places. |
| Build origin–destination combinations | Compute track schedule fields and persist the journey. |
| Assemble price/capacity choices | Use submitted structures in discovery and reservations. |
| Filter returned search results | Query date, modality, availability, and profile/timetable context. |
| Choose places and participants | Register occupancy and booking documents. |
| Present accept/reject actions | Propagate booking state across related records. |
| Submit and display chat content | Persist messages and relay room events. |

The division above describes the original behavior, not a proposed target architecture. A future version should explicitly specify which rules are authoritative before relocating them.

## Main areas

- `src/router/index.js`: route declarations and screen loading.
- `src/store.js`: shared state and actions.
- `src/components/admin/route`: journey construction and management.
- `src/components/search`: discovery and travel requests.
- `src/components/booking`: passenger and parcel reservation.
- `src/components/admin/settings`: participant profile, preferences, and certifications.
- Conversation and notification components: contextual participant communication.

Android and iOS companion applications are WebView clients of the product. Their presence does not imply independent native implementations of these business rules.

This document describes the original implementation through static source review. “Observed” means a read, write, or transition was traced in the reviewed code; it does not mean the application was executed. A schema field without an identified consumer is not automatically obsolete. Future behavior specifications and improvements belong to a separate modernization stage.

## Detailed views

[Component diagrams](component-architecture.md) · [Workflow sequences](workflow-sequences.md) · [External integrations](integrations.md)
