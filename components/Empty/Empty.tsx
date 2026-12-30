import Placeholdericon from "@/icons/Placeholdericon";

type EmptyProps = {
  Title?: string;
  Description?: string;
};

function Empty({ Title, Description }: EmptyProps) {
  return (
    <div className="w-full h-full flex flex-col  justify-center items-center gap-4">
      <div className="border border-neutral-500 rounded-md p-3">
        <Placeholdericon size="14px" className="text-neutral-500" />
      </div>
      <h6 className="text-xl font-normal text-neutral-500 text-center">
        {Title}
      </h6>
      <p className="text-sm font-normal text-neutral-500 text-center">
        {Description}
      </p>
    </div>
  );
}

export default Empty;
