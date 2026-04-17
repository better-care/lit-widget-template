/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */

import {html, LitElement} from 'lit';
import {customElement, property, state} from 'lit/decorators.js';
import {myElementStyles} from './my-element-styles';
import {addYears, differenceInMonths, differenceInYears } from 'date-fns';

class Person {
  public age: string;
  public initials: string | undefined;

  constructor(public id: string,
              public firstName: string,
              public lastName: string,
              public dateOfBirth: string,
              public gender: string) {
    try {
      const now = new Date();
      const years = differenceInYears(now, this.dateOfBirth);
      const months = differenceInMonths(now, addYears(this.dateOfBirth, years));
      this.age = `${years}y ${months}m`;
      this.initials = firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase();
    } catch {
      this.age = '';
    }
  }
}

@customElement('my-element')
export class MyElement extends LitElement {
  static override styles = myElementStyles;

  /** Output data emitter - follows Better Care widget specification */
  outputData = new EventTarget();

  @state()
  person: Person | undefined;

  @state()
  hideAvatar = false;

  @property({type: Object, reflect: true})
  get descriptor() {
    return {
      ...descriptor,
    };
  }

  @property({type: Object})
  set inputData(value: {person: Person, viewConfig: {hideAvatar: boolean | undefined}} | undefined) {
    const { person, viewConfig } = value ?? {};
    if (person) {
      this.person = new Person(
        person.id,
        person.firstName,
        person!.lastName,
        person!.dateOfBirth,
        person!.gender,
      );
    }

    this.hideAvatar = !!viewConfig?.hideAvatar;
  }

  override render() {
    const { initials, firstName, lastName, dateOfBirth, age, id } = this.person ?? {};

    return html`
      <div class="banner" @click=${() => this.emitOutputData(id)}">
        ${
          this.hideAvatar ? null : html`<div class="avatar">${initials}</div>` 
        }
        <div>
          <p class="name">${firstName} ${lastName}</p>
          <div class="meta">
            <span class="meta-item">DOB <span>${dateOfBirth}</span></span>
            <span class="meta-item">Age <span>${age}</span></span>
            <span class="meta-item">ID <span class="id">${id}</span></span>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Emit output data following Better Care widget specification
   * outputData must have the same schema as inputData
   */
  private emitOutputData(value: string | undefined) {
    // Create custom event for output data (Better Studio compatible)
    const outputEvent = new CustomEvent('output-data', {
      detail: value,
      bubbles: true,
      composed: true,
    });

    // Also emit with widget-output naming for Better Studio compatibility
    const widgetOutputEvent = new CustomEvent('outputAction', {
      detail: value,
      bubbles: true,
      composed: true,
    });

    // Dispatch both events
    this.dispatchEvent(outputEvent);
    this.dispatchEvent(widgetOutputEvent);

    // Also emit via the outputData EventTarget for compatibility
    this.outputData.dispatchEvent(new CustomEvent('data', {detail: value}));

    console.log('Widget outputData emitted:', value);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-element': MyElement;
  }
}

export const descriptor = {
  valueModel: {
    type: 'object',
    objectModel: {
      person: {
        type: 'object',
        objectModel: {
          id: { type: 'string', metadata: {title: 'Identifier'} },
          firstName: { type: 'string', metadata: {title: 'First Name'} },
          lastName: { type: 'string', metadata: {title: 'Last Name'} },
          dateOfBirth: { type: 'string', metadata: {title: 'Date of Birth'} },
          gender: { type: 'string', metadata: {title: 'Gender'} },
        }
      },
      viewConfig: {
        type: 'object',
        objectModel: {
          hideAvatar: { type: 'boolean', input: ['static'], metadata: { title: 'Hide Avatar'} },
        }
      }
    }
  }
};


