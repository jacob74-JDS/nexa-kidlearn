# Architecture

## Letter tracing module

The mobile app captures finger strokes, runs TensorFlow.js on-device to classify a letter (A–E in the MVP), and gives immediate feedback with `expo-speech`. Progress is stored in AsyncStorage first. When the device is online and a Supabase access token is present, the app POSTs aggregated progress rows to `apps/api`, which upserts into the `progress` table using the Supabase service role.

Premium story and M-Pesa flows live in other folders; this module does not depend on them.
