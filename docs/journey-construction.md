# How the publishing assistant constructs a journey

## Ordered stops become bookable segments

The assistant works from an ordered itinerary. It generates origin–destination combinations across stops and carries the intermediate path for each combination. For A → B → C, the meaningful combinations are A → B, B → C, and A → C.

This distinction supports both search and occupancy. A passenger may only need part of a driver's journey, while that reservation still affects capacity on the overlapping part of the route.

## Travel times and prices

The interface queries route-time services and associates durations with the route representation. Its price-building logic creates pricing structures for the generated tracks. The backend later derives track departure dates/times from the journey departure and accumulated durations.

The profile's currency context participates in the price representation. Prices are therefore not just a label displayed on a search result: they become part of the booking data sent to the backend.

## Mapping from wizard to API

| Wizard output | Submitted structure | Backend result |
| --- | --- | --- |
| Current participant | `companyId` | `Tours.id_company` and copied profile summary. |
| Inherited profile timetable | `timetableId` | `Tours.id_timetable`. |
| Date and departure | Journey inside `data` | Journey date/time and computed track schedule. |
| Requested places | `unity.seats` in the journey | Capacity representation associated with the tour. |
| Driver identity | `driver` filled from profile name | Journey driver context. |
| Ordered itinerary | Journey `route` and its `tracks` | Embedded itinerary with bookable segments. |
| Booking mode | `automaticBooking` | `automatic_booking`. |
| Trip / meeting modes | `modalTour`, `modalMeeting` | `modal_tour`, `modal_meeting`. |
| Money-related choices | `money`, `moneyForPackages` | `money_seat`, `money_package`. |
| Parcel configuration | `packages` | Journey parcel-capacity context. |
| Final description | `comment` | Participant-facing journey comment. |

## Simplification of the inherited vehicle model

The assistant creates a unit with number `default`, profile-based owner/company information, and a single floor/capacity entry. It sets `overbooking` to false and uses a default tour price descriptor. This is concrete evidence of adaptation from a richer transport-management structure.

It does not prove that all other vehicle fields or administrative routes are removable. Their full consumer inventory remains a separate question.

## After successful publication

The interface receives the stored journey and clears its draft route state. A future behavior specification should distinguish this successful completion from a failed submission so a user's itinerary is not lost before confirmation.

## Source

[Comment.vue](../src/components/admin/route/trip/Comment.vue)

This document describes the original implementation through static source review. “Observed” means a read, write, or transition was traced in the reviewed code; it does not mean the application was executed. A schema field without an identified consumer is not automatically obsolete. Future behavior specifications and improvements belong to a separate modernization stage.
