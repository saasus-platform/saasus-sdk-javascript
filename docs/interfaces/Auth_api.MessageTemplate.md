[saasus-sdk](../README.md) / [Auth/api](../modules/Auth_api.md) / MessageTemplate

# Interface: MessageTemplate

[Auth/api](../modules/Auth_api.md).MessageTemplate

**`Export`**

MessageTemplate

## Table of contents

### Properties

- [html\_message](Auth_api.MessageTemplate.md#html_message)
- [message](Auth_api.MessageTemplate.md#message)
- [subject](Auth_api.MessageTemplate.md#subject)

## Properties

### html\_message

• `Optional` **html\_message**: `string`

HTML message Only available for the user invitation email (invite_tenant_user). If set, the email is sent with both the message and the HTML message. The message is also required when the HTML message is set.

**`Memberof`**

MessageTemplate

#### Defined in

[src/generated/Auth/api.ts:1281](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L1281)

___

### message

• **message**: `string`

Message

**`Memberof`**

MessageTemplate

#### Defined in

[src/generated/Auth/api.ts:1275](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L1275)

___

### subject

• **subject**: `string`

Title

**`Memberof`**

MessageTemplate

#### Defined in

[src/generated/Auth/api.ts:1269](https://github.com/saasus-platform/saasus-sdk-javascript/blob/4f37ef7/src/generated/Auth/api.ts#L1269)
