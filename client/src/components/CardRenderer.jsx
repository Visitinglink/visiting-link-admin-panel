                    import React from "react";
                    import MakeupArtistCard from "./cards/MakeupArtistCard";
                    import InteriorDesignerCard from "./cards/InteriorDesignerCard";
                    import TravelAgentCard from "./cards/TravelAgentCard";
                    import EcommerceCard from "./cards/EcommerceCard";
                    import LinkPro from "./cards/LinkPro";
                    import CustomisedCardRenderer from "./CustomisedCardRenderer";

                    const CardRenderer = ({
                      cardData,
                      category,
                      template,
                      hiddenFields = [],
                      customisations = {},
                      isCustom = false,
                    }) => {
                      // Debug logging
                      // console.log('CardRenderer props:', {
                      //   cardData,
                      //   category,
                      //   template,
                      //   hiddenFields,
                      //   customisations
                      // });
                      // console.log('CardRenderer - cardData._id:', cardData?._id);
                      // console.log('CardRenderer - cardData.cardId:', cardData?.cardId);

                      // Check for problematic data types
                      if (cardData) {
                        Object.entries(cardData).forEach(([key, value]) => {
                          if (
                            typeof value === "object" &&
                            value !== null &&
                            !Array.isArray(value)
                          ) {
                            // console.log(`Warning: Field '${key}' is an object:`, value);
                          }
                        });
                      }

                      if (!cardData || !category) {
                        // console.log('CardRenderer: Missing cardData or category');
                        return (
                          <div className="bg-gray-100 p-8 rounded-lg text-center text-gray-500">
                            <p>No card data available</p>
                            <p className="text-sm mt-2">CardData: {JSON.stringify(cardData)}</p>
                            <p className="text-sm">Category: {JSON.stringify(category)}</p>
                          </div>
                        );
                      }

                      // Ensure we have valid data
                      const safeCardData = cardData || {};
                      const safeCategory = category || {
                        categoryId: "unknown",
                        categoryName: "Unknown",
                      };
                      const safeHiddenFields = hiddenFields || [];
                      const safeCustomisations = customisations || {};

                      // Determine if customised card should be used
                      // Use the customised card strictly when isCustom is true
                      const hasCustomisations = !!isCustom;

                      // Debug: Log customization detection
                      // console.log('CardRenderer - Customizations:', safeCustomisations);
                      // console.log('CardRenderer - Has customizations:', hasCustomisations);

                      // Skip deep customization diagnostics; isCustom flag solely controls custom render

                      // Render the appropriate card component based on category
                      const renderCardByCategory = () => {
                        // Debug: Log category for troubleshooting
                        // console.log(
                        //   "CardRenderer - Category:",
                        //   safeCategory?.categoryId,
                        //   safeCategory?.categoryName
                        // );
                        // console.log(
                        //   "CardRenderer - CardData keys:",
                        //   Object.keys(safeCardData || {})
                        // );

                        // Use customised card renderer if customisations/customCardData are present
                        if (hasCustomisations) {
                          return (
                            <CustomisedCardRenderer
                              cardData={safeCardData}
                              cardId={safeCardData._id || safeCardData.cardId}
                              hiddenFields={safeHiddenFields}
                              customisations={safeCustomisations}
                            />
                          );
                        }

                        // Otherwise use the standard card components
                        switch (safeCategory.categoryId) {
                          case "makeup-artist":
                            return (
                              <MakeupArtistCard
                                cardData={safeCardData}
                                hiddenFields={safeHiddenFields}
                                customisations={safeCustomisations}
                                cardId={safeCardData._id || safeCardData.cardId}
                              />
                            );
                          case "interior-designer":
                            return (
                              <InteriorDesignerCard
                                cardData={safeCardData}
                                hiddenFields={safeHiddenFields}
                                customisations={safeCustomisations}
                                cardId={safeCardData._id || safeCardData.cardId}
                              />
                            );
                          case "travel-agent":
                            return (
                              <TravelAgentCard
                                cardData={safeCardData}
                                hiddenFields={safeHiddenFields}
                                customisations={safeCustomisations}
                                cardId={safeCardData._id || safeCardData.cardId}
                              />
                            );
                          case "ecommerce":
                          case "local-shops":
                            return (
                              <EcommerceCard
                                cardData={safeCardData}
                                hiddenFields={safeHiddenFields}
                                customisations={safeCustomisations}
                                cardId={safeCardData._id || safeCardData.cardId}
                              />
                            );
                          case "link-pro":
                            return (
                              <LinkPro
                                cardData={safeCardData}
                                hiddenFields={safeHiddenFields}
                                customisations={safeCustomisations}
                                cardId={safeCardData._id || safeCardData.cardId}
                              />
                            );
                          default:
                            // Fallback to a generic card
                            return (
                              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg max-w-sm mx-auto">
                                <div className="text-center">
                                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    {safeCardData.name || "Name"}
                                  </h3>
                                  <p className="text-sm text-gray-600">
                                    {safeCategory.categoryName} -{" "}
                                    {safeCardData.email || "Not provided"}
                                  </p>
                                </div>
                              </div>
                            );
                        }
                      };

                      try {
                        return renderCardByCategory();
                      } catch (error) {
                        console.error("Error rendering card:", error);
                        console.error("Category:", safeCategory);
                        console.error("CardData:", cardData);
                        return (
                          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                            <p className="font-semibold">Error rendering card</p>
                            <p className="text-sm mt-1">{error.message}</p>
                            <p className="text-xs mt-1">
                              Category: {safeCategory?.categoryId || "Unknown"}
                            </p>
                            <details className="mt-2">
                              <summary className="cursor-pointer text-sm">Show details</summary>
                              <pre className="text-xs mt-1 overflow-auto">
                                {JSON.stringify(
                                  { category: safeCategory, error: error.stack },
                                  null,
                                  2
                                )}
                              </pre>
                            </details>
                          </div>
                        );
                      }
                    };

                    export default CardRenderer;
