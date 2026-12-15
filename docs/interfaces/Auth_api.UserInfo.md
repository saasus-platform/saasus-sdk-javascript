[saasus-sdk](../README.md) / [Auth/api](../modules/Auth_api.md) / UserInfo

# Interface: UserInfo

[Auth/api](../modules/Auth_api.md).UserInfo

**`Export`**

UserInfo

## Table of contents

### Properties

- [email](Auth_api.UserInfo.md#email)
- [id](Auth_api.UserInfo.md#id)
- [sign\_in\_id](Auth_api.UserInfo.md#sign_in_id)
- [tenants](Auth_api.UserInfo.md#tenants)
- [user\_attribute](Auth_api.UserInfo.md#user_attribute)

## Properties

### email

• **email**: `string`

E-mail. For sign-in ID authentication users, this field is an empty string.

**`Memberof`**

UserInfo

#### Defined in

[src/generated/Auth/api.ts:3229](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L3229)

___

### id

• **id**: `string`

**`Memberof`**

UserInfo

#### Defined in

[src/generated/Auth/api.ts:3223](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L3223)

___

### sign\_in\_id

• **sign\_in\_id**: `string`

Sign-in ID. For email authentication users, this field is an empty string.

**`Memberof`**

UserInfo

#### Defined in

[src/generated/Auth/api.ts:3235](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L3235)

___

### tenants

• **tenants**: [`UserAvailableTenant`](Auth_api.UserAvailableTenant.md)[]

Tenant Info

**`Memberof`**

UserInfo

#### Defined in

[src/generated/Auth/api.ts:3247](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L3247)

___

### user\_attribute

• **user\_attribute**: `Object`

user additional attributes

**`Memberof`**

UserInfo

#### Index signature

▪ [key: `string`]: `any`

#### Defined in

[src/generated/Auth/api.ts:3241](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L3241)
