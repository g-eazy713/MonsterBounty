import { useForm } from "react-hook-form";

export default function BountyHunterForm({ initialData }) {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
        useForm({ defaultValues: initialData ?? defaultValues });

    const onSubmit = (values) => {
        const dto = {
            name: values.name.trim(),
            age: Number(values.age),
            weapon: values.weapon.trim(),
            experience: values?.experience?.trim() || null,
        };

    };


    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label>Name</label>
            <input {...register("name", { required: "Name is required" })} />
            { errors.name && <small>{errors.name.message}</small> }

            <label>Age</label>
            <input type="number" {...register("age", { required: "Age is required" })} />
            { errors.age && <small>{errors.age.message}</small> }

            <label>Weapon</label>
            <input {...register("weapon", { required: "Weapon is required" })} />
            { errors.weapon && <small>{errors.weapon.message}</small> }

            <label>Experience (optional)</label>
            <textarea {...register("experience")} />

            <button disabled={isSubmitting} type="submit">
                { isSubmitting ? "Saving..." : "Save" }
            </button>
            <button type="button" onClick={() => reset(defaultValues)}>Clear</button>
        </form>
    );
}
// defaultValues must match BountyHunterRequest (frontend → backend)
const defaultValues = {
    name: "",
    age: "",          // string in input; convert to number on submit
    weapon: "",
    experience: "",   // optional
};


