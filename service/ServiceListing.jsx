// import React from "react";
// import FilterIcon from "../assets/rivet-icons_filter.svg";
// import CategoriesIcon from "../assets/iconamoon_category-light.svg";
// import DistanceIcon from "../assets/mdi_map-marker-distance.svg";
// import ArrowIcon from "../assets/weui_arrow-filled (1).svg";

// function ServiceListing() {
//   return (
//     <div className="bg-white w-full overflow-visible">
//       <div className="max-w-7xl mx-[50px] px-6 sm:px-6 lg:px-8 pt-[130px] pb-[20px] relative">
//         {/* Title Section */}
//         <div className="mb-8">
//           <h2 className="font-montserrat text-3xl sm:text-4xl font-semibold text-black leading-tight">
//             SERVICE PROVIDERS{" "}
//             <span className="font-normal">- Hair Treatments & Salons</span>
//           </h2>
//         </div>

//         {/* Filters Section */}
//         <div className="flex flex-wrap items-center gap-4 mb-8">
//           {/* Filters Button */}
//           <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 transition-colors">
//             <img src={FilterIcon} alt="Filters" className="w-5 h-5" />
//             <span>Filters</span>
//           </button>

//           {/* Categories Dropdown */}
//           <div className="flex-1 sm:flex-none sm:w-[280px] relative">
//             <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 bg-white relative">
//               <img src={CategoriesIcon} alt="Categories" className="w-5 h-5" />
//               <select
//                 className="w-full bg-transparent outline-none text-gray-600 font-medium appearance-none pr-10 z-10 relative"
//               >
//                 <option>Categories</option>
//                 <option>Hair Treatments</option>
//                 <option>Salons</option>
//               </select>
//               {/* Arrow Icon */}
//               <img
//                 src={ArrowIcon}
//                 alt="Arrow"
//                 className="w-[20px] h-[18px] absolute right-4 pointer-events-none z-20"
//                 style={{
//                   top: "50%",
//                   transform: "translateY(-50%) rotate(90deg)",
//                   filter: "invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0) contrast(100%)",
//                 }}
//               />
//             </div>
//           </div>

//           {/* Distance Dropdown */}
//           <div className="flex-1 sm:flex-none sm:w-[200px] relative">
//             <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 bg-white relative">
//               <img src={DistanceIcon} alt="Distance" className="w-5 h-5" />
//               <select
//                 className="w-full bg-transparent outline-none text-gray-600 font-medium appearance-none pr-10 z-10 relative"
//               >
//                 <option>Distance</option>
//                 <option>Nearby (0 - 5km)</option>
//                 <option>5 - 10km</option>
//                 <option>10 -25km</option>
//                 <option>25 - 50km</option>
//               </select>
//               {/* Arrow Icon */}
//               <img
//                 src={ArrowIcon}
//                 alt="Arrow"
//                 className="w-[25px] h-[18px] absolute right-4 pointer-events-none z-20"
//                 style={{
//                   top: "50%",
//                   transform: "translateY(-50%) rotate(90deg)",
//                   filter: "invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0) contrast(100%)",
//                 }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="absolute left-0 right-0 h-px bg-gray-300"></div>
//       </div>
//     </div>
//   );
// }

// export default ServiceListing;
import React, { useState, useEffect, useRef } from "react";
import FilterIcon from "../assets/rivet-icons_filter.svg";
import CategoriesIcon from "../assets/iconamoon_category-light.svg";
import DistanceIcon from "../assets/mdi_map-marker-distance.svg";
import ArrowIcon from "../assets/weui_arrow-filled (1).svg";
import DealCardGrid from "./ServiceCardGrid";
import PartnerSection from "../home/PartnerSection";

function ServiceListing() {
  // State variables for dropdown controls
  const [showCategories, setShowCategories] = useState(false); // Show/hide categories menu
  const [showDistance, setShowDistance] = useState(false); // Show/hide distance menu
  const [selectedCategory, setSelectedCategory] = useState(null); // Selected category
  const [selectedDistance, setSelectedDistance] = useState("Distance"); // Selected distance
  const [openNested, setOpenNested] = useState(null); // Opened nested category index

  // Separate refs for DESKTOP and MOBILE to avoid collisions
  const categoriesRefDesktop = useRef(null);
  const categoriesRefMobile = useRef(null);
  const distanceRefDesktop = useRef(null);
  const distanceRefMobile = useRef(null);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      const inDesktopCat = categoriesRefDesktop.current?.contains(event.target);
      const inMobileCat = categoriesRefMobile.current?.contains(event.target);
      // We keep this to detect clicks inside expanded subcategory area
      const inSubcategoryPanel = !!event.target.closest(".subcategory-panel");

      const inCategories = inDesktopCat || inMobileCat || inSubcategoryPanel;

      const inDesktopDist = distanceRefDesktop.current?.contains(event.target);
      const inMobileDist = distanceRefMobile.current?.contains(event.target);
      const inDistance = inDesktopDist || inMobileDist;

      if (!inCategories && !inDistance) {
        setShowCategories(false);
        setShowDistance(false);
        setOpenNested(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Categories with subcategories (your original list)
  const categories = [
    {
      name: "Skin, hair & beauty",
      subcategories: [
        "Skin care clinic and dermatologists",
        "Hair Treatments & Salons",
        "Beauty Therapists & Makeup Artists",
        "Clean Beauty Products and DIY Tips",
      ],
    },
    {
      name: "Body Therapies",
      subcategories: [
        "Spa & Massage Therapists",
        "Physiotherapy & Pain Relief",
        "Ayurveda & Traditional Therapies",
        "Postpartum Body Care",
      ],
    },
    {
      name: "Fitness & Body Movement",
      subcategories: [
        "Personal Trainers & Gym Programs",
        "Yoga & Pilates Instructors",
        "Dance & Zumba classes",
        "Pre/Postnatal Fitness Programs",
      ],
    },
    {
      name: "Diet & Weight Management",
      subcategories: [
        "Nutritionists & Dieticians",
        "Weight Loss Programs",
        "PCOS/Thyroid Diet Plans",
        "Healthy Recipes & Meal Planning",
      ],
    },
    {
      name: "Health & Wellness",
      subcategories: [
        "Gynecologists & Intimate Health Clinics",
        "Hormonal Health Experts",
        "Preventive Screenings & Diagnostics",
        "Sexual Wellness & Hygiene Products",
      ],
    },
    {
      name: "Mental & Emotional Wellness",
      subcategories: [
        "Psychologists & Therapists",
        "Stress, Anxiety & Burnout Coaching",
        "Support Groups (e.g., postpartum, grief)",
        "Mindfulness & Meditation Sessions",
      ],
    },
    {
      name: "Career & Money Management",
      subcategories: [
        "Career Coaching & Mentorship",
        "Resume Help & Job Search Support",
        "Personal Finance & Budgeting Tools",
        "Small Business & Startup Support",
      ],
    },
    {
      name: "Travel & Relaxation",
      subcategories: [
        "Solo Travel for Women",
        "Wellness Retreats & Staycations",
        "Safe Travel Planning & Tips",
        "Travel Insurance & Emergency Help",
      ],
    },
    {
      name: "Friend, Fun & Community",
      subcategories: [
        "Local Meetups & Women's Circles",
        "Book Clubs, Hobby Groups & Events",
        "Volunteering & Social Impact",
        "Online Communities & Safe Forums",
      ],
    },
    {
      name: "Legal Services",
      subcategories: [
        "Women's Rights & Protection Lawyers",
        "Divorce, Custody & Property Legal Help",
        "Workplace Harassment Advisors",
        "Online Legal Consultations",
      ],
    },
    {
      name: "Parenting & Childcare",
      subcategories: [
        "Parenting Coaches & Workshops",
        "Pediatricians & Child Therapists",
        "Nanny & Babysitting Services",
        "Schooling & Learning Resources",
      ],
    },
    {
      name: "Other Services",
      subcategories: [
        "Emergency Helplines (Mental, Medical, Legal)",
        "Domestic Help & Elder Care",
        "Safe Commute & Cab Services",
        "Women-Friendly Home Maintenance",
      ],
    },
  ];

  // Distance filter options
  const distances = ["Nearby (0 - 5km)", "5 - 10km", "10 - 25km", "25 - 50km"];

  // Toggle nested subcategories
  const toggleNestedDropdown = (index) => {
    setOpenNested((prev) => (prev === index ? null : index));
  };

  // Handle category selection
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setShowCategories(false);
    setOpenNested(null);
  };

  // CSS for accordion (inserted in component so no external file required)
  const accordionStyles = `
    /* accordion wrapper controls the expansion animation */
    .accordion-wrapper {
      max-height: 0;
      overflow: hidden;
      opacity: 0;
      transition: max-height 0.35s cubic-bezier(.2,.9,.3,1), opacity 0.25s ease;
    }
    .accordion-wrapper.open {
      max-height: 520px; /* allows the container to grow; inner .accordion-content can scroll */
      opacity: 1;
    }

    /* the inner content area — will scroll if content taller than allowed height */
    .accordion-content {
      max-height: 420px; /* content visible area; adjust as needed */
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      scroll-behavior: smooth;
    }

    /* optional small visual nicety for the scrollbar on webkit */
    .accordion-content::-webkit-scrollbar {
      width: 6px;
    }
    .accordion-content::-webkit-scrollbar-thumb {
      background: rgba(0,0,0,0.08);
      border-radius: 6px;
    }

    /* mobile tweak: slightly smaller limits and a little slower for a softer feel */
    @media (max-width: 640px) {
      .accordion-wrapper.open {
        max-height: 420px;
        transition: max-height 0.42s cubic-bezier(.2,.9,.3,1), opacity 0.32s ease;
      }
      .accordion-content {
        max-height: 300px;
      }
    }
  `;

  return (
    <div className="bg-white w-full overflow-visible">
      {/* inject the accordion CSS into this component */}
      <style>{accordionStyles}</style>

      {/* DESKTOP VIEW */}
      <div className="hidden sm:block">
        <div className="max-w-7xl mx-[50px] px-6 sm:px-6 lg:px-8 pt-[130px] pb-[20px] relative">
          {/* Page Title */}
          <div className="mb-8">
            <h2 className="font-montserrat text-3xl sm:text-4xl font-semibold text-black leading-tight">
              SERVICE PROVIDERS{" "}
              <span className="font-normal">- Hair Treatments & Salons</span>
            </h2>
          </div>

          {/* Filters Section */}
          <div className="text-[#606060] font-medium font-montserrat flex flex-wrap items-center gap-4 mb-8 text-[18px]">
            {/* Filters Icon + Label */}
            <img src={FilterIcon} alt="Filters" className="w-5 h-5" />
            <span>Filters</span>
            <div></div>

            {/* Categories Dropdown (DESKTOP) */}
            <div
              className="relative inline-block mr-4"
              ref={categoriesRefDesktop}
              style={{ width: "380px", flexShrink: 0 }}
            >
              <div
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 bg-white relative cursor-pointer"
                onClick={() => {
                  setShowCategories((prev) => !prev);
                  setShowDistance(false);
                  setOpenNested(null);
                }}
              >
                <img src={CategoriesIcon} alt="Categories" className="w-5 h-5" />
                <span className="text-[#606060] font-montserrat text-[18px] font-medium">
                  Categories
                </span>
                {/* Arrow icon rotation based on dropdown state */}
                <img
                  src={ArrowIcon}
                  alt="Arrow"
                  className="w-[20px] h-[18px] absolute right-4 transition-transform duration-200"
                  style={{
                    top: "50%",
                    transform: showCategories
                      ? "translateY(-50%) rotate(270deg)"
                      : "translateY(-50%) rotate(90deg)",
                    filter:
                      "invert(0%) sepia(0%) saturate(0%) hue-rotate(45deg) brightness(0) contrast(100%)",
                  }}
                />
              </div>

              {/* Categories Menu */}
              {showCategories && (
                <div
                  className="absolute z-50 mt-2 bg-white rounded-lg shadow-lg border border-gray-200"
                  style={{ borderRadius: "12px", padding: "8px", width: "380px" }}
                >
                  {categories.map((category, index) => (
                    <React.Fragment key={category.name}>
                      {/* Main Category Item */}
                      <div
                        className={`flex items-center justify-between cursor-pointer px-4 py-3 rounded-md ${
                          openNested === index ? "bg-purple-200" : "hover:bg-purple-200"
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (category.subcategories.length > 0) {
                            toggleNestedDropdown(index);
                          } else {
                            handleCategorySelect(category.name);
                          }
                        }}
                      >
                        <span className="font-montserrat text-[16px]" style={{ color: "#202020" }}>
                          {category.name}
                        </span>

                        {/* Arrow for nested menu */}
                        {category.subcategories.length > 0 && (
                          <img
                            src={ArrowIcon}
                            alt="Arrow"
                            className="w-[16px] h-[14px] transition-transform duration-200"
                            style={{
                              transform: openNested === index ? "rotate(270deg)" : "rotate(90deg)",
                              filter:
                                openNested === index
                                  ? "invert(25%) sepia(75%) saturate(630%) hue-rotate(250deg) brightness(90%) contrast(85%)"
                                  : "invert(40%) sepia(10%) saturate(0%) hue-rotate(0deg) brightness(60%) contrast(80%)",
                            }}
                          />
                        )}
                      </div>

                      {/* Accordion-style subcategories (inside same dropdown box) */}
                      <div className={`accordion-wrapper ${openNested === index ? "open" : ""} subcategory-panel`}>
                        <div className="accordion-content">
                          {category.subcategories.map((subcat) => (
                            <div
                              key={subcat}
                              className="px-4 py-2 cursor-pointer hover:bg-purple-100 rounded-md"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCategorySelect(subcat);
                              }}
                            >
                              <span className="font-montserrat text-[15px]" style={{ color: "#606060" }}>
                                {subcat}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Divider after Legal Services */}
                      {category.name === "Legal Services" && <div className="h-px bg-gray-200 my-1 mx-3"></div>}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>

            {/* Distance Dropdown (DESKTOP) */}
            <div className="relative" ref={distanceRefDesktop} style={{ width: "200px", flexShrink: 0 }}>
              <div
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-300 bg-white relative cursor-pointer"
                onClick={() => {
                  setShowDistance((prev) => !prev);
                  setShowCategories(false);
                  setOpenNested(null);
                }}
                style={{ width: "250px" }}
              >
                <img src={DistanceIcon} alt="Distance" className="w-10 h-5" />
                <span className="text-gray-600 font-montserrat text-[18px] font-medium">
                  {selectedDistance}
                </span>
                {/* Arrow rotation */}
                <img
                  src={ArrowIcon}
                  alt="Arrow"
                  className="w-[20px] h-[18px] absolute right-4 transition-transform duration-200"
                  style={{
                    top: "50%",
                    transform: showDistance ? "translateY(-50%) rotate(270deg)" : "translateY(-50%) rotate(90deg)",
                    filter: "invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0) contrast(100%)",
                  }}
                />
              </div>

              {/* Distance Menu */}
              {showDistance && (
                <div className="absolute z-50 mt-2 bg-white rounded-md shadow-lg border border-gray-200" style={{ borderRadius: "20px", padding: "8px", width: "250px" }}>
                  {distances.map((distance) => (
                    <div
                      key={distance}
                      className="hover:bg-purple-200 cursor-pointer"
                      style={{ padding: "12px 16px", borderRadius: "10px" }}
                      onClick={() => {
                        setSelectedDistance(distance);
                        setShowDistance(false);
                      }}
                    >
                      <span className="text-gray-700 font-montserrat text-[16px]">{distance}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="block sm:hidden px-4 pt-[120px] pb-4">
        {/* Title */}
        <div className="mb-6">
          <h2 className="font-montserrat text-2xl font-semibold text-black leading-tight">
            SERVICE PROVIDERS <span className="font-normal">- Hair Treatments & Salons</span>
          </h2>
        </div>

        {/* Filters label */}
        <div className="flex items-center gap-2 mb-4">
          <img src={FilterIcon} alt="Filters" className="w-5 h-5" />
          <span className="text-gray-600 font-montserrat text-lg">Filters</span>
        </div>

        {/* Categories & Distance side by side */}
        <div className="flex flex-row items-center gap-3 mb-4">
          {/* Categories (Mobile) */}
          <div className="relative flex-1 min-w-0" ref={categoriesRefMobile}>
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-full border border-gray-300 bg-white relative cursor-pointer"
              onClick={() => {
                setShowCategories((prev) => !prev);
                setShowDistance(false);
                setOpenNested(null);
              }}
            >
              <img src={CategoriesIcon} alt="Categories" className="w-5 h-5" />
              <span className="text-[#606060] font-montserrat text-base font-medium truncate">Categories</span>
              <img
                src={ArrowIcon}
                alt="Arrow"
                className="w-[16px] h-[14px] absolute right-3 transition-transform duration-200"
                style={{
                  top: "50%",
                  transform: showCategories ? "translateY(-50%) rotate(270deg)" : "translateY(-50%) rotate(90deg)",
                  filter: "invert(0%) sepia(0%) saturate(0%) hue-rotate(45deg) brightness(0) contrast(100%)",
                }}
              />
            </div>

            {/* Categories Menu (Mobile) */}
            {showCategories && (
              <div className="absolute z-50 mt-2 w-full max-w-[90vw] bg-white rounded-lg shadow-lg border border-gray-200">
                {categories.map((category, index) => (
                  <React.Fragment key={category.name}>
                    {/* Main Category */}
                    <div
                      className={`flex items-center justify-between cursor-pointer px-4 py-3 rounded-md ${
                        openNested === index ? "bg-purple-200" : "hover:bg-purple-200"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (category.subcategories.length > 0) {
                          toggleNestedDropdown(index);
                        } else {
                          handleCategorySelect(category.name);
                        }
                      }}
                    >
                      <span className="font-montserrat text-sm" style={{ color: "#202020" }}>{category.name}</span>
                      {category.subcategories.length > 0 && (
                        <img
                          src={ArrowIcon}
                          alt="Arrow"
                          className="w-[14px] h-[12px] transition-transform duration-200"
                          style={{
                            transform: openNested === index ? "rotate(270deg)" : "rotate(90deg)",
                            filter:
                              openNested === index
                                ? "invert(25%) sepia(75%) saturate(630%) hue-rotate(250deg) brightness(90%) contrast(85%)"
                                : "invert(40%) sepia(10%) saturate(0%) hue-rotate(0deg) brightness(60%) contrast(80%)",
                          }}
                        />
                      )}
                    </div>

                    {/* Accordion-style subcategories in same box (mobile) */}
                    <div className={`accordion-wrapper ${openNested === index ? "open" : ""} subcategory-panel`}>
                      <div className="accordion-content">
                        {openNested === index &&
                          category.subcategories.map((subcat) => (
                            <div
                              key={subcat}
                              className="px-4 py-2 cursor-pointer hover:bg-purple-100 rounded-md"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCategorySelect(subcat);
                              }}
                            >
                              <span className="font-montserrat text-xs" style={{ color: "#606060" }}>{subcat}</span>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Divider after Legal Services */}
                    {category.name === "Legal Services" && <div className="h-px bg-gray-200 my-1 mx-3"></div>}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* Distance (Mobile) */}
          <div className="relative flex-1 min-w-0" ref={distanceRefMobile}>
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-full border border-gray-300 bg-white relative cursor-pointer"
              onClick={() => {
                setShowDistance((prev) => !prev);
                setShowCategories(false);
                setOpenNested(null);
              }}
            >
              <img src={DistanceIcon} alt="Distance" className="w-5 h-5" />
              <span className="text-gray-600 font-montserrat text-base font-medium truncate">{selectedDistance}</span>
              <img
                src={ArrowIcon}
                alt="Arrow"
                className="w-[16px] h-[14px] absolute right-3 transition-transform duration-200"
                style={{
                  top: "50%",
                  transform: showDistance ? "translateY(-50%) rotate(270deg)" : "translateY(-50%) rotate(90deg)",
                  filter: "invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0) contrast(100%)",
                }}
              />
            </div>

            {/* Distance Menu (Mobile) */}
            {showDistance && (
              <div className="absolute z-50 mt-2 w-full max-w-[90vw] bg-white rounded-lg shadow-lg border border-gray-200">
                {distances.map((distance) => (
                  <div key={distance} className="cursor-pointer px-4 py-3 hover:bg-purple-200 rounded-md overflow-hidden" onClick={() => { setSelectedDistance(distance); setShowDistance(false); }}>
                    <span className="text-gray-700 font-montserrat text-sm">{distance}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Divider */}
        <div className="absolute left-0 right-0 h-px bg-gray-300"></div>
        <div className="bg-white w-full">
          <DealCardGrid />
        </div>
          <div className="flex justify-center"><PartnerSection/></div>
      </div>
    
      

    
  );
}

export default ServiceListing;
