type HeaderProps = {
  title: string
}

export const Header = ({ title }: HeaderProps) => {
  return (
    <div className="flex justify-center align-middle text-center">
        <h1 className='font-fa text-xl md:text-2xl lg:text-2xl text-stone-800 [-webkit-text-stroke:0.8px_#292524] tracking-[1px] mt-13'>
            {title}
        </h1>
    </div>
  )
}
