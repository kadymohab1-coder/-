import {Globe, MapPin} from 'lucide-react';
import {COUNTRIES, getCitiesByCountry, getCityById} from '../data/cities';

interface CountryCitySelectorProps {
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  idPrefix: string;
  minHeightClass?: string;
}

export function CountryCitySelector({
  selectedCityId,
  onSelectCity,
  idPrefix,
  minHeightClass = 'min-h-[44px]',
}: CountryCitySelectorProps) {
  const activeCity = getCityById(selectedCityId);
  const selectedCountry = activeCity.country;
  const countryCities = getCitiesByCountry(selectedCountry);

  const handleCountryChange = (nextCountry: string) => {
    const nextCities = getCitiesByCountry(nextCountry);
    if (nextCities.length > 0) {
      onSelectCity(nextCities[0].id);
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`${idPrefix}-country`}
            className="flex items-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300 mb-1"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span>البلد / الدولة</span>
          </label>
          <select
            id={`${idPrefix}-country`}
            value={selectedCountry}
            onChange={(e) => handleCountryChange(e.target.value)}
            className={`w-full ${minHeightClass} px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer`}
          >
            {COUNTRIES.map((group) => (
              <option key={group.country} value={group.country}>
                {group.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-city`}
            className="flex items-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300 mb-1"
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>المدينة / المحافظة</span>
          </label>
          <select
            id={`${idPrefix}-city`}
            value={activeCity.id}
            onChange={(e) => onSelectCity(e.target.value)}
            className={`w-full ${minHeightClass} px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer`}
          >
            {countryCities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-[11px] text-brown-700 dark:text-cream-200/70">
        اختر بلدك أولاً ثم مدينتك أو محافظتك لأن المواقيت قد تختلف بعدة دقائق بين مدينة وأخرى.
      </p>
    </div>
  );
}
