// Model.js
// -----------------------
// @module Case
define("JJ.WishlistCreation.WishlistCreation.SS2Model", ["Backbone", "Utils"], function(
    Backbone,
    Utils
) {
    "use strict";

    // @class Case.Fields.Model @extends Backbone.Model
    return Backbone.Model.extend({
        //@property {String} urlRoot
        urlRoot: Utils.getAbsoluteUrl(
            getExtensionAssetsPath(
                "Modules/WishlistCreation/SuiteScript2/WishlistCreation.Service.ss"
            ),
            true
        )
});
});
