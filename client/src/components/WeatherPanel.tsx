import { ExternalLink } from "lucide-react";

const IMD_AGRA_FORECAST =
  "https://city.imd.gov.in/citywx/city_weather_test_try_warnings.php?id=42259";

export function WeatherPanel({ linkLabel }: { linkLabel: string }) {
  return (
    <div className="weather-panel">
      <div className="weather-current">
        <a className="weather-official-link" href={IMD_AGRA_FORECAST}>
          {linkLabel}
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
