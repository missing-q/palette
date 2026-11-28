export class PaletteTokenHUD extends foundry.applications.hud.TokenHUD {
  /**
  static DEFAULT_OPTIONS = foundry.utils.mergeObject(
    super.DEFAULT_OPTIONS,
    //{ actions: { effect: { buttons: [0, 2], handler: PaletteTokenHUD.#onToggleEffect } } }, //implement laterrr
    //{ inplace: false }
  )*/


  static DEFAULT_OPTIONS = {
    actions: {
      deleteHand: PaletteTokenHUD.#deleteHand
    }
  };

  static PARTS = {
    ...super.PARTS,
    hand: {
      template: "./systems/palette/templates/token/hand.hbs"
    }
  };

  /** @override */
  async _preparePartContext(partId, context, options) {
    context = await super._preparePartContext(partId, context, options);
    if (partId === "hand") {
      //append hand to context
      context.hand = this?.actor?.system?.hand?.value || [];
    }
    return context;
  }

  /** @override */
  _onRender(context, options) {
    super._onRender(context, options);
    // Render in center of the hud (hopefully on the bottom since document is typically top-down...?)
    const customPart = this.element.querySelector('[data-application-part="hand"]');
    const middleCol = this.element.querySelector(".col.middle");
    if (customPart && middleCol) middleCol.append(customPart);
  }

  //deletes hand based off icon that was clicked on
  static async #deleteHand(event, target) {
    //console.log(event)
    //console.log(target)
    var select = event.target.dataset.index
    console.log(select)
    var data = this.actor.system.hand.value
    data.splice(select,1);
    this.actor.update({"system.hand.value": data})
  }

  //manual implementation of status toggle behaviors - right click should add more instances
  static async #onToggleEffect(event, target) {

  }
}