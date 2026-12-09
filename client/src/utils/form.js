import nowLocal from "@/utils/time"

export default function emptyForm(ACCOUNTS){
    return{
        type: "debit",
        amount: "",
        date: nowLocal(),
        description: "",
        category: "",
        counterparty: "",
        account: ACCOUNTS[0],
        method: "",
        fee: "",
        tags: "",
        notes: "",
        recurring: false
    }
};

function validate(form) {
  const errors = {};
  const amount = Number(form.amount);

  if (!form.amount || Number.isNaN(amount) || amount <= 0) {
    errors.amount = "Enter an amount greater than 0.";
  }
  if (!form.date) {
    errors.date = "Choose the date and time.";
  }
  if (!form.description.trim()) {
    errors.description = "Add a short description.";
  }
  if (!form.category) {
    errors.category = "Pick a category.";
  }
  if (form.fee !== "" && (Number.isNaN(Number(form.fee)) || Number(form.fee) < 0)) {
    errors.fee = "Fee must be 0 or more.";
  }
  return errors;
}

export {validate}