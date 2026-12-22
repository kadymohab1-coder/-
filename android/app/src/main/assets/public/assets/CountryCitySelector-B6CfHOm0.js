import { t as Globe } from "./globe-int0XkNK.js";
import { H as require_jsx_runtime, _t as createLucideIcon, h as getCityById, m as getCitiesByCountry, p as COUNTRIES } from "./index-1edwbOJ2.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
// src/components/CountryCitySelector.tsx
var import_jsx_runtime = require_jsx_runtime();
function CountryCitySelector({ selectedCityId, onSelectCity, idPrefix, minHeightClass = "min-h-[44px]" }) {
	const activeCity = getCityById(selectedCityId);
	const selectedCountry = activeCity.country;
	const countryCities = getCitiesByCountry(selectedCountry);
	const handleCountryChange = (nextCountry) => {
		const nextCities = getCitiesByCountry(nextCountry);
		if (nextCities.length > 0) onSelectCity(nextCities[0].id);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
				htmlFor: `${idPrefix}-country`,
				className: "flex items-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300 mb-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Globe, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "البلد / الدولة" })]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
				id: `${idPrefix}-country`,
				value: selectedCountry,
				onChange: (e) => handleCountryChange(e.target.value),
				className: `w-full ${minHeightClass} px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer`,
				children: COUNTRIES.map((group) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
					value: group.country,
					children: group.label
				}, group.country))
			})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
				htmlFor: `${idPrefix}-city`,
				className: "flex items-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300 mb-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "المدينة / المحافظة" })]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
				id: `${idPrefix}-city`,
				value: activeCity.id,
				onChange: (e) => onSelectCity(e.target.value),
				className: `w-full ${minHeightClass} px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer`,
				children: countryCities.map((c) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
					value: c.id,
					children: c.label
				}, c.id))
			})] })]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-[11px] text-brown-700 dark:text-cream-200/70",
			children: "اختر بلدك أولاً ثم مدينتك أو محافظتك لأن المواقيت قد تختلف بعدة دقائق بين مدينة وأخرى."
		})]
	});
}
export { CountryCitySelector as t };
