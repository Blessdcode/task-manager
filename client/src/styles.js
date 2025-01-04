const styles = {
  boxWidth: "xl:max-w-[1280px] w-full m-auto  ",

  heading1:
    "font-semibold sm:text-[2rem] text-[1.5rem]  sm:leading-[3rem] leading-[2rem]  capitalize font-sans",
  heading2:
    "font-semibold sm:text-[1.5rem] text-[1rem]  sm:leading-[2.5rem] leading-[2rem]  capitalize font-sans ",
  paragraph: "text-base  font-sans",

  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",
  flexBetween: "flex items-center justify-between",
  grid: "grid grid-cols-1 md:grid-cols-2 gap-6",

  paddingX: "sm:px-16 px-6",
  paddingY: "sm:py-16 py-6",
  padding: "sm:px-16 px-6 sm:py-12 py-4",

  marginX: "sm:mx-16 mx-0",
  marginY: "sm:my-16 my-6",
};

export const layout = {
  section: `flex md:flex-row flex-col ${styles.paddingY}`,
  sectionReverse: `flex md:flex-row flex-col-reverse ${styles.paddingY}`,

  sectionImgReverse: `flex-1 flex ${styles.flexCenter} md:mr-10 mr-0 md:mt-0 mt-10 relative`,
  sectionImg: `flex-1 flex ${styles.flexCenter} md:ml-10 ml-0 md:mt-0 mt-10 relative`,

  sectionInfo: `flex-1 ${styles.flexStart} flex-col`,
};

export default styles;
