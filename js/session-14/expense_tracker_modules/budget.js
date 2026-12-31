import { formatRupees } from "./utils.js";

export function checkBudget(total, limit) {

    if (total <= limit) {

        return "Within budget";

    } else {

        let extra = total - limit;

        return "Over budget by " + formatRupees(extra);

    }

}