[saasus-sdk](../README.md) / [Pricing/api](../modules/Pricing_api.md) / SavePricingPlanParam

# Interface: SavePricingPlanParam

[Pricing/api](../modules/Pricing_api.md).SavePricingPlanParam

**`Export`**

SavePricingPlanParam

## Table of contents

### Properties

- [description](Pricing_api.SavePricingPlanParam.md#description)
- [display\_name](Pricing_api.SavePricingPlanParam.md#display_name)
- [menu\_ids](Pricing_api.SavePricingPlanParam.md#menu_ids)
- [metering\_unit\_limits](Pricing_api.SavePricingPlanParam.md#metering_unit_limits)
- [name](Pricing_api.SavePricingPlanParam.md#name)

## Properties

### description

• **description**: `string`

Pricing plan description

**`Memberof`**

SavePricingPlanParam

#### Defined in

[src/generated/Pricing/api.ts:1578](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Pricing/api.ts#L1578)

___

### display\_name

• **display\_name**: `string`

Pricing plan display name

**`Memberof`**

SavePricingPlanParam

#### Defined in

[src/generated/Pricing/api.ts:1572](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Pricing/api.ts#L1572)

___

### menu\_ids

• **menu\_ids**: `string`[]

Menu ID to be added to the pricing plan

**`Memberof`**

SavePricingPlanParam

#### Defined in

[src/generated/Pricing/api.ts:1584](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Pricing/api.ts#L1584)

___

### metering\_unit\_limits

• `Optional` **metering\_unit\_limits**: [`MeteringUnitLimit`](Pricing_api.MeteringUnitLimit.md)[]

Usage limits independent of billing. On update, omit to preserve, send an empty array to clear, or provide the complete replacement list.

**`Memberof`**

SavePricingPlanParam

#### Defined in

[src/generated/Pricing/api.ts:1590](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Pricing/api.ts#L1590)

___

### name

• **name**: `string`

Pricing plan name

**`Memberof`**

SavePricingPlanParam

#### Defined in

[src/generated/Pricing/api.ts:1566](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Pricing/api.ts#L1566)
