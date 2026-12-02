import Image from 'next/image';
import { Mission, DonateCTA } from '@/components';

export default function Home() {
  return (
    <div className="bg-sky-100 pt-8">
      {/* <div className="relative flex flex-col justify-center items-center md:flex-row bg-sky-100 w-full h-auto">
        <div className="w-full md:w-1/2">
          <h1 className="my-10 font-quicksand text-3xl font-bold text-gray-700 font-geist px-10 text-center">
            Speech Avenues Therapy Co Communication Cultivation Academy
          </h1>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/images/satcschool.webp"
            alt="SATC Logo"
            height={250}
            width={500}
            className="w-full h-full object-cover px-10"
          />
        </div>
      </div> */}
      {/* <div className="max-w-3xl mx-auto px-4 py-8">
        <DonateCTA description="Help Communication Cultivation Academy build a lasting home for students and young adults with complex communication needs. Your support helps create a stable, welcoming environment where communication, independence, and meaningful learning opportunities can flourish." />
      </div> */}
      <Image
        src="/images/newhero.webp"
        alt="Speech Avenues Therapy and educational programs"
        width={1659}
        height={948}
        className="w-full h-auto md:mb-12 mb-8 rounded-sm"
      />
      <Mission />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <DonateCTA description="Help Communication Cultivation Academy build a lasting home for students and young adults with complex communication needs. Your support helps create a stable, welcoming environment where communication, independence, and meaningful learning opportunities can flourish." />
      </div>
    </div>
  );
}
