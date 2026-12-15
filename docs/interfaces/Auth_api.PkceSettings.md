[saasus-sdk](../README.md) / [Auth/api](../modules/Auth_api.md) / PkceSettings

# Interface: PkceSettings

[Auth/api](../modules/Auth_api.md).PkceSettings

PKCE settings for hosted login.

**`Export`**

PkceSettings

## Table of contents

### Properties

- [pkce\_required](Auth_api.PkceSettings.md#pkce_required)
- [pkce\_start\_url](Auth_api.PkceSettings.md#pkce_start_url)

## Properties

### pkce\_required

• **pkce\_required**: `boolean`

Whether PKCE is required at hosted login entry. Required when updating PKCE settings; defaults to false for unconfigured environments.

**`Memberof`**

PkceSettings

#### Defined in

[src/generated/Auth/api.ts:1490](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L1490)

___

### pkce\_start\_url

• **pkce\_start\_url**: `string`

HTTP(S) URL where the application starts PKCE. Required when updating PKCE settings. An empty string uses callback_url.

**`Memberof`**

PkceSettings

#### Defined in

[src/generated/Auth/api.ts:1496](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L1496)
