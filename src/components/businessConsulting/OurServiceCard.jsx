export default function OurServiceCard({ item }) {
  return (
    <>
      <div className="bg-[#FAFAFA] first:pl-0 last:pr-0 px-5 md:px-6 lg:px-[30px] h-full border-b sm:border-b-0 sm:border-r border-dashed border-[#E3E3E3] last:border-none">
        <div className="mb-4 md:mb-6 lg:mb-8 2xl:mb-10 w-[60px] h-[60px] md:w-[68px] md:h-[68px] lg:w-[74px] lg:h-[74px]">
          <img
            className="w-[68px] h-[68px] text-primary"
            src={item?.icon}
            alt={item?.title}
          />
        </div>
        <h2
          className="text-sm md:text-base lg:text-lg 2xl:text-[24px] font-medium mb-4 md:mb-6 lg:mb-8 2xl:mb-10"
          style={{
            color: "rgba(25, 50, 77, 1)",
          }}
        >
          {item?.title}
        </h2>
        <p
          className="text-sm sm:text-base"
          style={{
            color: "rgba(95, 117, 140, 1)",
          }}
        >
          {item?.description}
        </p>
      </div>
    </>
  );
}
