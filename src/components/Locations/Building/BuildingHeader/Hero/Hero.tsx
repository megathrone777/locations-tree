import React from "react";

import { useLocationsStore } from "@/hooks";
import { Icon } from "@/ui";

import { wrapperClass, mediaClass, iconClass } from "./Hero.css";

import type { TProps } from "./Hero.types";

const Hero: React.FC<TProps> = ({ i, name, numberOfFloors }) => {
  const { toggleBuilding } = useLocationsStore("toggleBuilding");

  const handleWrapperClick = (): void => {
    toggleBuilding(i);
  };

  const isEditable = false;

  return (
    <div
      className={wrapperClass}
      onClick={handleWrapperClick}
    >
      <div className={mediaClass}>
        <Icon
          className={iconClass}
          id="building"
        />
      </div>

      <div
        className="
          gap-y-1
          grid grid-flow-row grid-rows-[repeat(2,auto)]
          items-center
        "
      >
        <div
          className="
            gap-x-2
            grid grid-flow-col
            items-center
          "
        >
          {isEditable ? (
            // <form
            //   action="#"
            //   className="
            //     gap-x-1
            //     grid grid-flow-col grid-cols-[auto_28px]
            //     h-6
            //     mobile:overflow-hidden
            //   "
            //   method="POST"
            //   onSubmit={handleNameSubmit}
            // >
            //   <input
            //     autoComplete="off"
            //     autoFocus
            //     className="
            //       border-b-2 border-b-primary
            //       font-semibold
            //       h-6
            //       text-gray-900 text-sm/tight
            //       mobile:max-w-full
            //     "
            //     name={`building-name-input-${buildingId}`}
            //     onChange={handleInputChange}
            //     onClick={handleClickPrevent}
            //     size={Math.max(buildingName.length - 10, 30)}
            //     spellCheck="false"
            //     type="text"
            //     value={inputValue}
            //   />

            //   <button
            //     className="
            //       bg-transparent
            //       grid
            //       justify-center
            //       items-center
            //       p-0
            //       rounded-full
            //       size-7
            //       text-cyan-500
            //       transition-[background-color,color]
            //       hover:text-cyan-600 hover:bg-cyan-50
            //     "
            //     onClick={handleClickPrevent}
            //     type="submit"
            //   >
            //     <Icon
            //       className="max-h-full size-3"
            //       id="checkmark"
            //     />
            //   </button>
            // </form>
            <></>
          ) : (
            <h6
              className="
                font-semibold
                text-gray-900 text-sm/tight
                mobile:line-clamp-2
              "
            >
              {name}
            </h6>
          )}

          {/* {isSuccess && (
            <span
              className="
                [animation-delay:0ms,3000ms]
                animate-fadeInOut
								font-normal
								inline-flex
								items-center
								text-green-500 text-sm/tight
                mobile:absolute mobile:text-xs mobile:bg-white
                mobile:p-0.5 mobile:rounded-sm mobile:z-2
                mobile:top-1/2 mobile:-translate-y-1/2 mobile:left-full
							"
              onAnimationEnd={handleSuccessAnimationEnd}
            >
              Gespeichert
            </span>
          )} */}
        </div>

        <p
          className="
            font-normal
            text-xs text-gray-500
          "
        >
          {numberOfFloors} {numberOfFloors > 1 ? "Etagen" : "Etage"}
        </p>
      </div>
    </div>
  );
};

export { Hero };
