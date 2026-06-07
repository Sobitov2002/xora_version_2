import clsx from "clsx";
import type { ReactNode } from "react";
import { Marker } from "./marker";

interface ButtunType {
    icon?: string;
    children: ReactNode;
    href?: string
    containerClassName?: string;
    onClick?: () => void;
    markerFill?: string;
}
const Button = ({ icon, children, href, containerClassName, onClick, markerFill }: ButtunType) => {
    const Inner = () => (
        <>
            <span className="relative flex items-center min-h-[60px] px-4 g4 rounded-2xl  inner-before group-hover:opacity-100  overflow-hidden">
                <span>
                    <Marker fill={markerFill || "#2EF2FF"} />
                </span>
                {icon && (
                    <img src={icon} alt="circle" className="size-10 mr-5 object-contain z-10" />
                )}
                <span className="relative z-2 font-poppins base-bold text-p1 uppercase">
                    {children}
                </span>
            </span>

            <span className="glow-before "></span>
        </>
    );
    return href ? (
        <a href={href} className={clsx("relative   p-0.5 g5 rounded-2xl shadow-500 group", containerClassName)}>
        </a>
    ) : (
        <button
            onClick={onClick}
            className={clsx(
                "relative p-0.5 g5 rounded-2xl shadow-500 group",
                containerClassName
            )}
        >
            <Inner />
        </button>
    )
}

export default Button