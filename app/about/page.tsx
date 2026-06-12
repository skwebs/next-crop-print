export default function About() {
  return (
    <div className="w-full flex justify-center px-4">
      <div className="max-w-screen-xl py-10 w-full">
        <div className="bg-white shadow sm:rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">About Photo Crop & Print</h1>
          <div className="prose prose-blue max-w-none text-gray-600 space-y-4">
            <p>
              Photo Crop & Print is a specialized tool designed to help you prepare your photos for professional printing.
              Whether you need passport-sized photos, custom grid arrangements for a photo album, or simple crops for social media,
              our tool provides a precise and easy-to-use interface.
            </p>
            <h2 className="text-xl font-semibold text-gray-800 mt-8">Key Features:</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Precise Cropping:</strong> Use our advanced cropping tool to select exactly the part of the image you want.</li>
              <li><strong>Grid Generation:</strong> Automatically arrange multiple copies of your photo on a single sheet (A4, 4x6, 5x7).</li>
              <li><strong>Customizable Layouts:</strong> Choose between portrait and landscape orientations.</li>
              <li><strong>Background Control:</strong> Set a custom background color for your photo grid.</li>
              <li><strong>High Resolution:</strong> Optimized for 300 DPI output to ensure high-quality prints.</li>
            </ul>
            <p className="mt-8">
              Developed by <a href="https://skwebs.github.io/" className="text-primary-600 hover:underline">SK Webs</a>, 
              this tool is built using the latest web technologies like Next.js, Redux Toolkit, and Tailwind CSS to provide 
              a seamless and fast user experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
