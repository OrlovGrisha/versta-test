import { useCreateOrderForm } from "../model/useCreateOrderForm";
import { Field } from "@/shared/ui/Field";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { getTodayDateString } from "@/shared/lib/today";
import styles from "./CreateOrderForm.module.css";

export function CreateOrderForm({ onCreated }) {
  const { values, errors, submitting, submitError, setField, handleSubmit } =
    useCreateOrderForm(onCreated);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Отправитель</h2>
        <Field label="Город отправителя" htmlFor="senderCity" error={errors.senderCity}>
          <Input
            id="senderCity"
            value={values.senderCity}
            onChange={(e) => setField("senderCity", e.target.value)}
          />
        </Field>
        <Field label="Адрес отправителя" htmlFor="senderAddress" error={errors.senderAddress}>
          <Input
            id="senderAddress"
            value={values.senderAddress}
            onChange={(e) => setField("senderAddress", e.target.value)}
          />
        </Field>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Получатель</h2>
        <Field label="Город получателя" htmlFor="receiverCity" error={errors.receiverCity}>
          <Input
            id="receiverCity"
            value={values.receiverCity}
            onChange={(e) => setField("receiverCity", e.target.value)}
          />
        </Field>
        <Field label="Адрес получателя" htmlFor="receiverAddress" error={errors.receiverAddress}>
          <Input
            id="receiverAddress"
            value={values.receiverAddress}
            onChange={(e) => setField("receiverAddress", e.target.value)}
          />
        </Field>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Груз</h2>
        <Field label="Вес груза, кг" htmlFor="weight" error={errors.weight}>
          <Input
            id="weight"
            type="number"
            min="0.01"
            step="0.01"
            value={values.weight}
            onChange={(e) => setField("weight", e.target.value)}
          />
        </Field>
        <Field label="Дата забора груза" htmlFor="dateToTake" error={errors.dateToTake}>
          <Input
            id="dateToTake"
            type="date"
            min={getTodayDateString()}
            value={values.dateToTake}
            onChange={(e) => setField("dateToTake", e.target.value)}
          />
        </Field>
      </div>

      {submitError && <p className={styles.submitError}>{submitError}</p>}

      <Button type="submit" disabled={submitting}>
        {submitting ? "Создание…" : "Создать заказ"}
      </Button>
    </form>
  );
}
