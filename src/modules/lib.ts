import { PricingMenu, PricingPlan, PricingUnit } from "../generated/Pricing";

/**
 * @deprecated This legacy helper reads the deprecated per-unit `upper_count`
 * field and is planned for removal in a future major release. Use
 * `pricingPlan.metering_unit_limits` instead.
 */
export function findUpperCountByMeteringUnitName(
  pricingPlan: PricingPlan,
  meteringUnitName: string
): number {
  let upper = 0;
  pricingPlan.pricing_menus.forEach((menus: PricingMenu) => {
    menus.units.forEach((unit: PricingUnit) => {
      if (
        "metering_unit_name" in unit &&
        unit.metering_unit_name == meteringUnitName
      ) {
        upper = unit.upper_count;
      }
    });
  });
  return upper;
}

/**
 * @deprecated This helper is planned for removal in a future major release.
 * Check `process.env.SAASUS_AUTH_MODE === "api"` directly instead.
 */
export function isAPI(): boolean {
  return process.env.SAASUS_AUTH_MODE === "api";
}
