"use strict";
import { HTTPFREE } from "../app.config";
import runtime from "serviceworker-webpack-plugin/lib/runtime";
import { _ } from "underscore";
let isSubscribed = false;

const applicationServerPublicKey =
  "EXAMPLE_CREDENTIAL_EBFDFE67_NOT_VALID";

// Check for service worker
if ("serviceWorker" in navigator && localStorage.getItem("userId")) {
  // send().catch(err => console.error(err));
  initialise();
}

function initialise() {
  // Register Service Worker
  console.log("Registering service worker...");
  try {
    runtime.register().then((swRegistration) => {
      console.log("Service Worker Registered...");
      swRegistration.pushManager.getSubscription().then(function(subscription) {
        isSubscribed = !(subscription === null);
        if (isSubscribed) {
          console.log("User IS subscribed.");
        } else {
          console.log("User is NOT subscribed.");
          subscribeUser(swRegistration);
        }
      });
    });
  } catch (e) {
    console.log(e);
  }
}

function subscribeUser(swRegistration) {
  const applicationServerKey = urlBase64ToUint8Array(
    applicationServerPublicKey
  );
  swRegistration.pushManager
    .subscribe({
      userVisibleOnly: true,
      applicationServerKey: applicationServerKey,
    })
    .then(function(subscription) {
      console.log("User is subscribed");
      updateSubscriptionOnServer(
        subscription,
        "subscription",
        localStorage.getItem("userId")
      );
      isSubscribed = true;
    })
    .catch(function(err) {
      console.log("Failed to subscribe the user: ", err);
    });
}

function updateSubscriptionOnServer(subscription, method, userId) {
  let data = {
    subscription: subscription,
    userId: userId,
    method: method,
  };
  // console.log(data)
  HTTPFREE.post("/subscribe", data).then((res) => {
    console.log("subscription updated in server:", method);
  });
}

function unsubscribeUser(userId) {
  console.log("Loading unsubscriber user");
  try {
    runtime.register().then((swRegistration) => {
      swRegistration.pushManager
        .getSubscription()
        .then(function(subscription) {
          if (subscription) {
            updateSubscriptionOnServer(subscription, "unsubscription", userId);
            console.log("User is unsubscribed.");
            isSubscribed = false;
            return subscription.unsubscribe();
          }
        })
        .catch(function(error) {
          console.log("Error unsubscribing", error);
        });
    });
  } catch (e) {
    console.log(e);
  }
}

export { unsubscribeUser, initialise };

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/\-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
