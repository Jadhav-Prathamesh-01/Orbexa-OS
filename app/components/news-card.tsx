interface NewsCardProps {
  title: string;
  date: string;
  category: string;
  image: string;
  href?: string;
}

export function NewsCard({ title, date, category, image, href = "#" }: NewsCardProps) {
  return (
    <a href={href} className="block group">
      <div className="bg-gray-900 rounded-2xl overflow-hidden hover:bg-gray-800 transition-colors">
        <div className="aspect-square relative overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <div className="text-sm text-gray-400 mb-2">
            {date} {category}
          </div>
          <h3 className="text-white text-lg font-medium mb-4 group-hover:text-gray-300 transition-colors">
            {title}
          </h3>
          <div className="text-blue-400 text-sm font-medium">
            Learn more →
          </div>
        </div>
      </div>
    </a>
  );
}
