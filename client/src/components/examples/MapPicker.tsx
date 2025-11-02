import { MapPicker } from "../MapPicker";

export default function MapPickerExample() {
  return (
    <div className="max-w-4xl p-8">
      <MapPicker
        onLocationSelect={(lat, lng) => console.log("Location selected:", lat, lng)}
        initialLat={37.7749}
        initialLng={-122.4194}
      />
    </div>
  );
}
