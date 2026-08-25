import { useState } from "react";
import { orderApi } from "@/entities/order/api/orderApi";
import { ApiError } from "@/shared/api/http";
import { getTodayDateString } from "@/shared/lib/today";

const INITIAL_VALUES = {
  senderCity: "",
  senderAddress: "",
  receiverCity: "",
  receiverAddress: "",
  weight: "",
  dateToTake: "",
};

function validate(values) {
  const errors = {};

  if (!values.senderCity.trim()) errors.senderCity = "Укажите город отправителя";
  if (!values.senderAddress.trim()) errors.senderAddress = "Укажите адрес отправителя";
  if (!values.receiverCity.trim()) errors.receiverCity = "Укажите город получателя";
  if (!values.receiverAddress.trim()) errors.receiverAddress = "Укажите адрес получателя";

  const weight = Number(values.weight.replace(",", "."));
  if (!values.weight.trim() || Number.isNaN(weight) || weight <= 0) {
    errors.weight = "Укажите вес больше нуля";
  }

  if (!values.dateToTake) {
    errors.dateToTake = "Укажите дату забора груза";
  } else if (values.dateToTake < getTodayDateString()) {
    errors.dateToTake = "Дата забора не может быть раньше сегодняшнего дня";
  }

  return errors;
}

export function useCreateOrderForm(onSuccess) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  function setField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      senderCity: values.senderCity.trim(),
      senderAddress: values.senderAddress.trim(),
      receiverCity: values.receiverCity.trim(),
      receiverAddress: values.receiverAddress.trim(),
      weight: Number(values.weight.replace(",", ".")),
      dateToTake: values.dateToTake,
    };

    setSubmitting(true);
    try {
      await orderApi.create(payload);
      onSuccess();
    } catch (error) {
      setSubmitError(error instanceof ApiError ? error.message : "Не удалось создать заказ");
    } finally {
      setSubmitting(false);
    }
  }

  return { values, errors, submitting, submitError, setField, handleSubmit };
}
