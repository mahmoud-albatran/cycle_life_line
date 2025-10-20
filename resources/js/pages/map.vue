<template>
    <AdminLayout>

        <div id="map"></div>

    </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '../layouts/AdminLayout.vue';

import leaflet from "leaflet";
import { onMounted, watchEffect } from "vue";
import { useGeolocation } from "@vueuse/core";

import { userMarker, nearbyMarkers } from "../stores/mapStore";
import axios from "axios";
import { icon } from 'leaflet';

const { coords } = useGeolocation();

let map: leaflet.Map;
let userGeoMarker: leaflet.Marker;

onMounted(() => {


    axios.get('api/map/warehouses', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    })
    .then((response) => {
        // localStorage.setItem('sadasd', JSON.stringify(response.data.warehouses))
        nearbyMarkers.value = response.data.warehouses
    })
    .catch((error) => {
        console.log(error)
    }).finally(() => {
    })
  map = leaflet
    .map("map")
    .setView([userMarker.value.latitude, userMarker.value.longitude], 20);



   var greenIcon = leaflet.icon({
        iconUrl: '/assets/warehouseMap.png',
        // shadowUrl: '/assets/warehouseMap.png',

        iconSize:     [22, 30], // size of the icon
        // shadowSize:   [50, 64], // size of the shadow
        // iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
        // shadowAnchor: [4, 62],  // the same for the shadow
        // popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
    });




  leaflet
    .tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    })
    .addTo(map);
// var greenIcon = leaflet.icon({iconUrl: '/assets/Voucher.png'})
  nearbyMarkers.value.forEach(({ latitude, longitude, name }) => {
    leaflet
      .marker([latitude, longitude], {icon: greenIcon})
      .addTo(map)
      .bindPopup(
        `Saved Marker at (<strong>${name}</strong>)`
      );
  });

//   map.addEventListener("click", (e) => {
//     const { lat: latitude, lng: longitude } = e.latlng;

//     leaflet
//       .marker([latitude, longitude])
//       .addTo(map)
//       .bindPopup(
//         `Saved Marker at (<strong>${latitude.toFixed(2)},${longitude.toFixed(
//           2
//         )}</strong>)`
//       );

//     nearbyMarkers.value.push({ latitude, longitude });
//   });
});

watchEffect(() => {
  if (
    coords.value.latitude !== Number.POSITIVE_INFINITY &&
    coords.value.longitude !== Number.POSITIVE_INFINITY
  ) {
    userMarker.value.latitude = coords.value.latitude;
    userMarker.value.longitude = coords.value.longitude;

    if (userGeoMarker) {
      map.removeLayer(userGeoMarker);
    }

    userGeoMarker = leaflet
      .marker([userMarker.value.latitude, userMarker.value.longitude])
      .addTo(map)
      .bindPopup("User Marker");

    map.setView([userMarker.value.latitude, userMarker.value.longitude], 13);

    const el = userGeoMarker.getElement();
    if (el) {
      el.style.filter = "hue-rotate(120deg)";
    }
  }
});
</script>

<style scoped>
#map {
  width: 100%;
  height: 100vh;
}
</style>
