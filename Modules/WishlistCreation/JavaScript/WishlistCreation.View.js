// @module JJ.WishlistCreation.WishlistCreation
define('JJ.WishlistCreation.WishlistCreation.View'
,	[
	'jj_wishlistcreation_wishlistcreation.tpl'
	
	,	'JJ.WishlistCreation.WishlistCreation.SS2Model'
	
	,	'Backbone'
    ]
, function (
	jj_wishlistcreation_wishlistcreation_tpl
	
	,	WishlistCreationSS2Model
	
	,	Backbone
)
{
    'use strict';

	// @class JJ.WishlistCreation.WishlistCreation.View @extends Backbone.View
	return Backbone.View.extend({

		template: jj_wishlistcreation_wishlistcreation_tpl

	,	initialize: function (options) {

			/*  Uncomment to test backend communication with an example service
				(you'll need to deploy and activate the extension first)
			*/

			// this.model = new WishlistCreationModel();
			// var self = this;
         	// this.model.fetch().done(function(result) {
			// 	self.message = result.message;
			// 	self.render();
      		// });
		this.container = options.container;
		this.model = options.model;

		if (!this.model) {
			console.warn('Model not passed to mywishlidtmoduleView');
		} else {
			console.log('Model received in wishlist view:', this.model.toJSON());
		}
		}

	,	events: {
		}

	,	bindings: {
		}

	, 	childViews: {

		}

		//@method getContext @return JJ.WishlistCreation.WishlistCreation.View.Context
	,	getContext: function getContext()
		{
			//@class JJ.WishlistCreation.WishlistCreation.View.Context
			this.message = this.message || 'Hello World!!'
			
			return {
				message: this.message
			};
		}
	});
});

