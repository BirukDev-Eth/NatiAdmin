import { useTestimonialContext } from "@/context/Testimonial";
import { deleteTestimony } from "@/services/testimonies";
export const Popup = () => {
  const { deleted, setDeleted , id } = useTestimonialContext();
    const Delete = async () =>{
     const result =  await deleteTestimony(id);
     console.log(result)
    }
  return (
    deleted && (
      <div className="absolute inset-0 z-[1000] flex justify-center items-center bg-slate-800/50 backdrop-blur-md">
        {/* Inner content */}
        <div className="relative bg-slate-900/10 border-1 border-slate-300 rounded-md p-6 w-80 text-center">
          <button
            className="absolute top-2 right-2 text-white text-xl"
            onClick={() => setDeleted(false)}
          >
            &times;
          </button>

          <p className="mb-4">Do you want to delete this item?</p>

          <div className="flex justify-center gap-4">
            <button className="bg-slate-500 border-2 border-slate-500 text-white px-2 py-1 rounded" onClick={()=>Delete()}>
              Yes
            </button>
            <button
              className="bg-slate-500 border-2 border-slate-500 text-white px-2 py-1 rounded"
              onClick={() => setDeleted(false)}
            >
              No
            </button>
          </div>
        </div>
      </div>
    )
  );
};
