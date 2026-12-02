const varian = {
  utama: "bg-utama text-white",
  garis: "bg-white text-tinta border-2 border-utama",
  teks: "bg-transparent text-tinta h-12",
};

export default function Button({
  varian: v = "utama",
  className = "",
  ...props
}) {
  return (
    <button
      className={`flex h-14 w-full items-center justify-center rounded-2xl text-[17px] font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta ${varian[v]} ${className}`}
      {...props}
    />
  );
}
