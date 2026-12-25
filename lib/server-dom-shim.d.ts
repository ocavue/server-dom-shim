declare const EventTarget_: typeof globalThis.EventTarget
type EventTarget_ = globalThis.EventTarget

declare const Element_: typeof globalThis.Element
type Element_ = globalThis.Element

declare const HTMLElement_: typeof globalThis.HTMLElement
type HTMLElement_ = globalThis.HTMLElement

declare const CustomElementRegistry_: typeof globalThis.CustomElementRegistry
type CustomElementRegistry_ = globalThis.CustomElementRegistry

declare const Event_: typeof globalThis.Event
type Event_ = globalThis.Event

declare const CustomEvent_: typeof globalThis.CustomEvent
type CustomEvent_<T = any> = globalThis.CustomEvent<T>

declare const MediaList_: typeof globalThis.MediaList
type MediaList_ = globalThis.MediaList

declare const StyleSheet_: typeof globalThis.StyleSheet
type StyleSheet_ = globalThis.StyleSheet

declare const CSSRule_: typeof globalThis.CSSRule
type CSSRule_ = globalThis.CSSRule

declare const CSSRuleList_: typeof globalThis.CSSRuleList
type CSSRuleList_ = globalThis.CSSRuleList

declare const CSSStyleSheet_: typeof globalThis.CSSStyleSheet
type CSSStyleSheet_ = globalThis.CSSStyleSheet

declare const customElements_: typeof globalThis.customElements

export {
  EventTarget_ as EventTarget,
  Element_ as Element,
  HTMLElement_ as HTMLElement,
  CustomElementRegistry_ as CustomElementRegistry,
  customElements_ as customElements,
  Event_ as Event,
  CustomEvent_ as CustomEvent,
  MediaList_ as MediaList,
  StyleSheet_ as StyleSheet,
  CSSRule_ as CSSRule,
  CSSRuleList_ as CSSRuleList,
  CSSStyleSheet_ as CSSStyleSheet,
}
