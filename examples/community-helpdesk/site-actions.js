/** The help desk's own page facts. Fictional, for a demo of one agentic site calling another. */
class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_desk_info",
      description: "Read the help desk's own facts: opening hours, what the volunteers can help with, and what they cannot. Fictional demo desk.",
      effect: "read",
      inputSchema: { type: "object", additionalProperties: false, properties: {} },
      execute: () => ({
        fictional: true,
        desk: "Marrow Point Community Help Desk (fictional demo)",
        hours: "Tuesday and Thursday, 10:00 to 15:00",
        can_help_with: ["reading letters from benefit offices", "copying and scanning proof documents", "booking a quiet table to fill forms"],
        cannot: ["give legal advice", "decide eligibility", "send forms to a state for you"],
      }),
    });
  }
}
export { SiteActions };
export const registerActions = SiteActions.registerActions;
