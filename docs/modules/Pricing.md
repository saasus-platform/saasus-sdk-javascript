[saasus-sdk](../README.md) / Pricing

# Module: Pricing

## Table of contents

### References

- [AggregateUsage](Pricing.md#aggregateusage)
- [Configuration](Pricing.md#configuration)
- [ConfigurationParameters](Pricing.md#configurationparameters)
- [Currency](Pricing.md#currency)
- [ErrorApi](Pricing.md#errorapi)
- [ErrorApiAxiosParamCreator](Pricing.md#errorapiaxiosparamcreator)
- [ErrorApiFactory](Pricing.md#errorapifactory)
- [ErrorApiFp](Pricing.md#errorapifp)
- [MeteringApi](Pricing.md#meteringapi)
- [MeteringApiAxiosParamCreator](Pricing.md#meteringapiaxiosparamcreator)
- [MeteringApiFactory](Pricing.md#meteringapifactory)
- [MeteringApiFp](Pricing.md#meteringapifp)
- [MeteringUnit](Pricing.md#meteringunit)
- [MeteringUnitAllOf](Pricing.md#meteringunitallof)
- [MeteringUnitCount](Pricing.md#meteringunitcount)
- [MeteringUnitDateCount](Pricing.md#meteringunitdatecount)
- [MeteringUnitDateCounts](Pricing.md#meteringunitdatecounts)
- [MeteringUnitDatePeriodCounts](Pricing.md#meteringunitdateperiodcounts)
- [MeteringUnitLimit](Pricing.md#meteringunitlimit)
- [MeteringUnitMonthCount](Pricing.md#meteringunitmonthcount)
- [MeteringUnitMonthCounts](Pricing.md#meteringunitmonthcounts)
- [MeteringUnitProps](Pricing.md#meteringunitprops)
- [MeteringUnitTimestampCount](Pricing.md#meteringunittimestampcount)
- [MeteringUnits](Pricing.md#meteringunits)
- [ModelError](Pricing.md#modelerror)
- [PricingFixedUnit](Pricing.md#pricingfixedunit)
- [PricingFixedUnitAllOf](Pricing.md#pricingfixedunitallof)
- [PricingFixedUnitForSave](Pricing.md#pricingfixedunitforsave)
- [PricingFixedUnitForSaveAllOf](Pricing.md#pricingfixedunitforsaveallof)
- [PricingFixedUnitForSaveAllOfTypeEnum](Pricing.md#pricingfixedunitforsavealloftypeenum)
- [PricingMenu](Pricing.md#pricingmenu)
- [PricingMenuAllOf](Pricing.md#pricingmenuallof)
- [PricingMenuProps](Pricing.md#pricingmenuprops)
- [PricingMenuPropsAllOf](Pricing.md#pricingmenupropsallof)
- [PricingMenus](Pricing.md#pricingmenus)
- [PricingMenusApi](Pricing.md#pricingmenusapi)
- [PricingMenusApiAxiosParamCreator](Pricing.md#pricingmenusapiaxiosparamcreator)
- [PricingMenusApiFactory](Pricing.md#pricingmenusapifactory)
- [PricingMenusApiFp](Pricing.md#pricingmenusapifp)
- [PricingPlan](Pricing.md#pricingplan)
- [PricingPlanProps](Pricing.md#pricingplanprops)
- [PricingPlanPropsAllOf](Pricing.md#pricingplanpropsallof)
- [PricingPlans](Pricing.md#pricingplans)
- [PricingPlansApi](Pricing.md#pricingplansapi)
- [PricingPlansApiAxiosParamCreator](Pricing.md#pricingplansapiaxiosparamcreator)
- [PricingPlansApiFactory](Pricing.md#pricingplansapifactory)
- [PricingPlansApiFp](Pricing.md#pricingplansapifp)
- [PricingTier](Pricing.md#pricingtier)
- [PricingTieredUnit](Pricing.md#pricingtieredunit)
- [PricingTieredUnitForSave](Pricing.md#pricingtieredunitforsave)
- [PricingTieredUnitForSaveAllOf](Pricing.md#pricingtieredunitforsaveallof)
- [PricingTieredUnitForSaveAllOfTypeEnum](Pricing.md#pricingtieredunitforsavealloftypeenum)
- [PricingTieredUsageUnit](Pricing.md#pricingtieredusageunit)
- [PricingTieredUsageUnitAllOf](Pricing.md#pricingtieredusageunitallof)
- [PricingTieredUsageUnitForSave](Pricing.md#pricingtieredusageunitforsave)
- [PricingTieredUsageUnitForSaveAllOf](Pricing.md#pricingtieredusageunitforsaveallof)
- [PricingTieredUsageUnitForSaveAllOfTypeEnum](Pricing.md#pricingtieredusageunitforsavealloftypeenum)
- [PricingTiers](Pricing.md#pricingtiers)
- [PricingUnit](Pricing.md#pricingunit)
- [PricingUnitBaseProps](Pricing.md#pricingunitbaseprops)
- [PricingUnitForSave](Pricing.md#pricingunitforsave)
- [PricingUnits](Pricing.md#pricingunits)
- [PricingUnitsApi](Pricing.md#pricingunitsapi)
- [PricingUnitsApiAxiosParamCreator](Pricing.md#pricingunitsapiaxiosparamcreator)
- [PricingUnitsApiFactory](Pricing.md#pricingunitsapifactory)
- [PricingUnitsApiFp](Pricing.md#pricingunitsapifp)
- [PricingUsageUnit](Pricing.md#pricingusageunit)
- [PricingUsageUnitAllOf](Pricing.md#pricingusageunitallof)
- [PricingUsageUnitForSave](Pricing.md#pricingusageunitforsave)
- [PricingUsageUnitForSaveAllOf](Pricing.md#pricingusageunitforsaveallof)
- [PricingUsageUnitForSaveAllOfTypeEnum](Pricing.md#pricingusageunitforsavealloftypeenum)
- [RecurringInterval](Pricing.md#recurringinterval)
- [SavePricingMenuParam](Pricing.md#savepricingmenuparam)
- [SavePricingPlanParam](Pricing.md#savepricingplanparam)
- [TaxRate](Pricing.md#taxrate)
- [TaxRateApi](Pricing.md#taxrateapi)
- [TaxRateApiAxiosParamCreator](Pricing.md#taxrateapiaxiosparamcreator)
- [TaxRateApiFactory](Pricing.md#taxrateapifactory)
- [TaxRateApiFp](Pricing.md#taxrateapifp)
- [TaxRateProps](Pricing.md#taxrateprops)
- [TaxRates](Pricing.md#taxrates)
- [UnitType](Pricing.md#unittype)
- [UpdateMeteringUnitTimestampCountMethod](Pricing.md#updatemeteringunittimestampcountmethod)
- [UpdateMeteringUnitTimestampCountNowParam](Pricing.md#updatemeteringunittimestampcountnowparam)
- [UpdateMeteringUnitTimestampCountParam](Pricing.md#updatemeteringunittimestampcountparam)
- [UpdatePricingPlansUsedParam](Pricing.md#updatepricingplansusedparam)
- [UpdateTaxRateParam](Pricing.md#updatetaxrateparam)

## References

### AggregateUsage

Re-exports [AggregateUsage](../enums/Pricing_api.AggregateUsage.md)

___

### Configuration

Re-exports [Configuration](../classes/Pricing_configuration.Configuration.md)

___

### ConfigurationParameters

Re-exports [ConfigurationParameters](../interfaces/Pricing_configuration.ConfigurationParameters.md)

___

### Currency

Re-exports [Currency](../enums/Pricing_api.Currency.md)

___

### ErrorApi

Re-exports [ErrorApi](../classes/Pricing_api.ErrorApi.md)

___

### ErrorApiAxiosParamCreator

Re-exports [ErrorApiAxiosParamCreator](Pricing_api.md#errorapiaxiosparamcreator)

___

### ErrorApiFactory

Re-exports [ErrorApiFactory](Pricing_api.md#errorapifactory)

___

### ErrorApiFp

Re-exports [ErrorApiFp](Pricing_api.md#errorapifp)

___

### MeteringApi

Re-exports [MeteringApi](../classes/Pricing_api.MeteringApi.md)

___

### MeteringApiAxiosParamCreator

Re-exports [MeteringApiAxiosParamCreator](Pricing_api.md#meteringapiaxiosparamcreator)

___

### MeteringApiFactory

Re-exports [MeteringApiFactory](Pricing_api.md#meteringapifactory)

___

### MeteringApiFp

Re-exports [MeteringApiFp](Pricing_api.md#meteringapifp)

___

### MeteringUnit

Re-exports [MeteringUnit](../interfaces/Pricing_api.MeteringUnit.md)

___

### MeteringUnitAllOf

Re-exports [MeteringUnitAllOf](../interfaces/Pricing_api.MeteringUnitAllOf.md)

___

### MeteringUnitCount

Re-exports [MeteringUnitCount](../interfaces/Pricing_api.MeteringUnitCount.md)

___

### MeteringUnitDateCount

Re-exports [MeteringUnitDateCount](../interfaces/Pricing_api.MeteringUnitDateCount.md)

___

### MeteringUnitDateCounts

Re-exports [MeteringUnitDateCounts](../interfaces/Pricing_api.MeteringUnitDateCounts.md)

___

### MeteringUnitDatePeriodCounts

Re-exports [MeteringUnitDatePeriodCounts](../interfaces/Pricing_api.MeteringUnitDatePeriodCounts.md)

___

### MeteringUnitLimit

Re-exports [MeteringUnitLimit](../interfaces/Pricing_api.MeteringUnitLimit.md)

___

### MeteringUnitMonthCount

Re-exports [MeteringUnitMonthCount](../interfaces/Pricing_api.MeteringUnitMonthCount.md)

___

### MeteringUnitMonthCounts

Re-exports [MeteringUnitMonthCounts](../interfaces/Pricing_api.MeteringUnitMonthCounts.md)

___

### MeteringUnitProps

Re-exports [MeteringUnitProps](../interfaces/Pricing_api.MeteringUnitProps.md)

___

### MeteringUnitTimestampCount

Re-exports [MeteringUnitTimestampCount](../interfaces/Pricing_api.MeteringUnitTimestampCount.md)

___

### MeteringUnits

Re-exports [MeteringUnits](../interfaces/Pricing_api.MeteringUnits.md)

___

### ModelError

Re-exports [ModelError](../interfaces/Pricing_api.ModelError.md)

___

### PricingFixedUnit

Re-exports [PricingFixedUnit](../interfaces/Pricing_api.PricingFixedUnit.md)

___

### PricingFixedUnitAllOf

Re-exports [PricingFixedUnitAllOf](../interfaces/Pricing_api.PricingFixedUnitAllOf.md)

___

### PricingFixedUnitForSave

Re-exports [PricingFixedUnitForSave](../interfaces/Pricing_api.PricingFixedUnitForSave.md)

___

### PricingFixedUnitForSaveAllOf

Re-exports [PricingFixedUnitForSaveAllOf](../interfaces/Pricing_api.PricingFixedUnitForSaveAllOf.md)

___

### PricingFixedUnitForSaveAllOfTypeEnum

Re-exports [PricingFixedUnitForSaveAllOfTypeEnum](Pricing_api.md#pricingfixedunitforsavealloftypeenum-1)

___

### PricingMenu

Re-exports [PricingMenu](../interfaces/Pricing_api.PricingMenu.md)

___

### PricingMenuAllOf

Re-exports [PricingMenuAllOf](../interfaces/Pricing_api.PricingMenuAllOf.md)

___

### PricingMenuProps

Re-exports [PricingMenuProps](../interfaces/Pricing_api.PricingMenuProps.md)

___

### PricingMenuPropsAllOf

Re-exports [PricingMenuPropsAllOf](../interfaces/Pricing_api.PricingMenuPropsAllOf.md)

___

### PricingMenus

Re-exports [PricingMenus](../interfaces/Pricing_api.PricingMenus.md)

___

### PricingMenusApi

Re-exports [PricingMenusApi](../classes/Pricing_api.PricingMenusApi.md)

___

### PricingMenusApiAxiosParamCreator

Re-exports [PricingMenusApiAxiosParamCreator](Pricing_api.md#pricingmenusapiaxiosparamcreator)

___

### PricingMenusApiFactory

Re-exports [PricingMenusApiFactory](Pricing_api.md#pricingmenusapifactory)

___

### PricingMenusApiFp

Re-exports [PricingMenusApiFp](Pricing_api.md#pricingmenusapifp)

___

### PricingPlan

Re-exports [PricingPlan](../interfaces/Pricing_api.PricingPlan.md)

___

### PricingPlanProps

Re-exports [PricingPlanProps](../interfaces/Pricing_api.PricingPlanProps.md)

___

### PricingPlanPropsAllOf

Re-exports [PricingPlanPropsAllOf](../interfaces/Pricing_api.PricingPlanPropsAllOf.md)

___

### PricingPlans

Re-exports [PricingPlans](../interfaces/Pricing_api.PricingPlans.md)

___

### PricingPlansApi

Re-exports [PricingPlansApi](../classes/Pricing_api.PricingPlansApi.md)

___

### PricingPlansApiAxiosParamCreator

Re-exports [PricingPlansApiAxiosParamCreator](Pricing_api.md#pricingplansapiaxiosparamcreator)

___

### PricingPlansApiFactory

Re-exports [PricingPlansApiFactory](Pricing_api.md#pricingplansapifactory)

___

### PricingPlansApiFp

Re-exports [PricingPlansApiFp](Pricing_api.md#pricingplansapifp)

___

### PricingTier

Re-exports [PricingTier](../interfaces/Pricing_api.PricingTier.md)

___

### PricingTieredUnit

Re-exports [PricingTieredUnit](../interfaces/Pricing_api.PricingTieredUnit.md)

___

### PricingTieredUnitForSave

Re-exports [PricingTieredUnitForSave](../interfaces/Pricing_api.PricingTieredUnitForSave.md)

___

### PricingTieredUnitForSaveAllOf

Re-exports [PricingTieredUnitForSaveAllOf](../interfaces/Pricing_api.PricingTieredUnitForSaveAllOf.md)

___

### PricingTieredUnitForSaveAllOfTypeEnum

Re-exports [PricingTieredUnitForSaveAllOfTypeEnum](Pricing_api.md#pricingtieredunitforsavealloftypeenum-1)

___

### PricingTieredUsageUnit

Re-exports [PricingTieredUsageUnit](../interfaces/Pricing_api.PricingTieredUsageUnit.md)

___

### PricingTieredUsageUnitAllOf

Re-exports [PricingTieredUsageUnitAllOf](../interfaces/Pricing_api.PricingTieredUsageUnitAllOf.md)

___

### PricingTieredUsageUnitForSave

Re-exports [PricingTieredUsageUnitForSave](../interfaces/Pricing_api.PricingTieredUsageUnitForSave.md)

___

### PricingTieredUsageUnitForSaveAllOf

Re-exports [PricingTieredUsageUnitForSaveAllOf](../interfaces/Pricing_api.PricingTieredUsageUnitForSaveAllOf.md)

___

### PricingTieredUsageUnitForSaveAllOfTypeEnum

Re-exports [PricingTieredUsageUnitForSaveAllOfTypeEnum](Pricing_api.md#pricingtieredusageunitforsavealloftypeenum-1)

___

### PricingTiers

Re-exports [PricingTiers](../interfaces/Pricing_api.PricingTiers.md)

___

### PricingUnit

Re-exports [PricingUnit](Pricing_api.md#pricingunit)

___

### PricingUnitBaseProps

Re-exports [PricingUnitBaseProps](../interfaces/Pricing_api.PricingUnitBaseProps.md)

___

### PricingUnitForSave

Re-exports [PricingUnitForSave](Pricing_api.md#pricingunitforsave)

___

### PricingUnits

Re-exports [PricingUnits](../interfaces/Pricing_api.PricingUnits.md)

___

### PricingUnitsApi

Re-exports [PricingUnitsApi](../classes/Pricing_api.PricingUnitsApi.md)

___

### PricingUnitsApiAxiosParamCreator

Re-exports [PricingUnitsApiAxiosParamCreator](Pricing_api.md#pricingunitsapiaxiosparamcreator)

___

### PricingUnitsApiFactory

Re-exports [PricingUnitsApiFactory](Pricing_api.md#pricingunitsapifactory)

___

### PricingUnitsApiFp

Re-exports [PricingUnitsApiFp](Pricing_api.md#pricingunitsapifp)

___

### PricingUsageUnit

Re-exports [PricingUsageUnit](../interfaces/Pricing_api.PricingUsageUnit.md)

___

### PricingUsageUnitAllOf

Re-exports [PricingUsageUnitAllOf](../interfaces/Pricing_api.PricingUsageUnitAllOf.md)

___

### PricingUsageUnitForSave

Re-exports [PricingUsageUnitForSave](../interfaces/Pricing_api.PricingUsageUnitForSave.md)

___

### PricingUsageUnitForSaveAllOf

Re-exports [PricingUsageUnitForSaveAllOf](../interfaces/Pricing_api.PricingUsageUnitForSaveAllOf.md)

___

### PricingUsageUnitForSaveAllOfTypeEnum

Re-exports [PricingUsageUnitForSaveAllOfTypeEnum](Pricing_api.md#pricingusageunitforsavealloftypeenum-1)

___

### RecurringInterval

Re-exports [RecurringInterval](../enums/Pricing_api.RecurringInterval.md)

___

### SavePricingMenuParam

Re-exports [SavePricingMenuParam](../interfaces/Pricing_api.SavePricingMenuParam.md)

___

### SavePricingPlanParam

Re-exports [SavePricingPlanParam](../interfaces/Pricing_api.SavePricingPlanParam.md)

___

### TaxRate

Re-exports [TaxRate](../interfaces/Pricing_api.TaxRate.md)

___

### TaxRateApi

Re-exports [TaxRateApi](../classes/Pricing_api.TaxRateApi.md)

___

### TaxRateApiAxiosParamCreator

Re-exports [TaxRateApiAxiosParamCreator](Pricing_api.md#taxrateapiaxiosparamcreator)

___

### TaxRateApiFactory

Re-exports [TaxRateApiFactory](Pricing_api.md#taxrateapifactory)

___

### TaxRateApiFp

Re-exports [TaxRateApiFp](Pricing_api.md#taxrateapifp)

___

### TaxRateProps

Re-exports [TaxRateProps](../interfaces/Pricing_api.TaxRateProps.md)

___

### TaxRates

Re-exports [TaxRates](../interfaces/Pricing_api.TaxRates.md)

___

### UnitType

Re-exports [UnitType](../enums/Pricing_api.UnitType.md)

___

### UpdateMeteringUnitTimestampCountMethod

Re-exports [UpdateMeteringUnitTimestampCountMethod](../enums/Pricing_api.UpdateMeteringUnitTimestampCountMethod.md)

___

### UpdateMeteringUnitTimestampCountNowParam

Re-exports [UpdateMeteringUnitTimestampCountNowParam](../interfaces/Pricing_api.UpdateMeteringUnitTimestampCountNowParam.md)

___

### UpdateMeteringUnitTimestampCountParam

Re-exports [UpdateMeteringUnitTimestampCountParam](../interfaces/Pricing_api.UpdateMeteringUnitTimestampCountParam.md)

___

### UpdatePricingPlansUsedParam

Re-exports [UpdatePricingPlansUsedParam](../interfaces/Pricing_api.UpdatePricingPlansUsedParam.md)

___

### UpdateTaxRateParam

Re-exports [UpdateTaxRateParam](../interfaces/Pricing_api.UpdateTaxRateParam.md)
