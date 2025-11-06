import { Card, CardContent } from "@/components/ui/card";

interface MenuCardProps {
  image: string;
  title: string;
  description: string;
  price: string;
}

const MenuCard = ({ image, title, description, price }: MenuCardProps) => {
  return (
    <Card className="overflow-hidden card-hover-effect border-border">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <span className="text-lg font-bold text-primary">{price}</span>
        </div>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default MenuCard;
