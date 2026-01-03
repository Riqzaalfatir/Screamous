import FooterImage from '../assets/footer.webp'

const Footer = () => {
  return (
    <div className='border-t-slate-300 border py-4'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className="flex flex-col md:flex-row justify-between gap-8 items-start">
            <div>
                <img src={FooterImage} alt="" />
                <p className='text-slate-700 text-sm max-w-sm'>To create contemporary motorcycle apparel & gear that keeps up with the rapid evolution of fashion trends while still being true to the spirit of motorcycle culture.</p>
            </div>
            <div className=''>
                <h3 className='text-xl font-bold mb-3'> Useful Links</h3>
                <div className='flex flex-col gap-2 font-semibold'>
                    <a href="">Company Profile</a>
                    <a href="">Be Our Partner</a>
                    <a href="Our Stores">Our Stores</a>
                </div>
            </div>
            <div className=''>
                <h3 className='text-xl font-bold mb-3'>Information</h3>
                <div className='flex flex-col gap-2 font-semibold'>
                    <a href="">Payment Confirmation</a>
                    <a href="">Track Your Order</a>
                    <a href="Our Stores">Return Policy</a>
                    <a href="">Contact Us</a>
                    <a href="FAQ"></a>
                </div>
            </div>
            <div className=''>
                <h3 className='text-xl font-bold mb-3'>Customer Service</h3>
                <div className='flex flex-col gap-2 font-semibold'>
                    <a href="">Online Purchase & Services</a>
                    <a href="">Monday –  Saturday</a>
                    <a href="Our Stores">(10.00 – 17.00 WIB)</a>
                    <a href="">Whatsapp : 08112459889</a>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
