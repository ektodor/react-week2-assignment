import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { TProduct } from "@/types";
import { useState } from "react";

const products: TProduct[] = [
  {
    category: "觀葉植物",
    content: "中型龜背竹盆栽，附陶瓷盆",
    description: "葉片大而有裂紋，增添室內綠意與設計感，適合放在客廳或辦公室",
    id: "-OgfJFmxWdT6ANMUWT-V",
    imageUrl:
      "https://images.unsplash.com/photo-1604866830513-d54766457f45?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imagesUrl: [
      "https://images.unsplash.com/photo-1585598117791-876ce25c1884?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
    is_enabled: 1,
    num: 1,
    origin_price: 900,
    price: 800,
    title: "中型龜背竹",
    unit: "盆",
  },
  {
    category: "開花植物",
    content: "粉色風信子，附小陶瓷盆",
    description: "花色柔美，香氣濃郁，適合擺放在窗邊或書桌旁",
    id: "-OgfJ9nDItbDf5FUC6K4",
    imageUrl:
      "https://images.unsplash.com/photo-1700202199358-76827c562da6?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imagesUrl: [
      "https://images.unsplash.com/photo-1659951129807-787d580f1ce4?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1753427754522-a6a58e48c2ca?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1718421766304-c6e80168e640?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
    is_enabled: 1,
    num: 2,
    origin_price: 420,
    price: 369,
    title: "粉色風信子盆栽",
    unit: "盆",
  },
  {
    category: "蕨類植物",
    content: "中型鐵線蕨，附裝飾盆",
    description: "葉片柔軟細緻，增添室內清新氣息，適合放在桌面或角落",
    id: "-OgfJ6WL5tgoOErcT95G",
    imageUrl:
      "https://images.unsplash.com/photo-1740822398245-92e529b825a9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imagesUrl: [
      "https://images.unsplash.com/photo-1754443790927-b736267381f4?q=80&w=1515&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1667238876013-7077797a92da?q=80&w=681&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
    is_enabled: 1,
    num: 3,
    origin_price: 400,
    price: 349,
    title: "中型鐵線蕨",
    unit: "盆",
  },
  {
    category: "多肉植物",
    content: "包含三種不同多肉植物，各一盆，土壤和小盆栽已準備好",
    description: "適合新手入門的多肉植物組合，耐旱好照顧，放在桌上或窗台都很美",
    id: "-OgfHY8KEPpHbFcx3iXU",
    imageUrl:
      "https://images.unsplash.com/photo-1531668897726-0338038642f2?q=80&w=721&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imagesUrl: [
      "https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=705&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1446071103084-c257b5f70672?q=80&w=684&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
    is_enabled: 1,
    num: 4,
    origin_price: 500,
    price: 399,
    title: "多肉植物組合",
    unit: "盆",
  },
];

export default function DashboardPage() {
  const [tempProduct, setTempProduct] = useState<TProduct | null>();
  return (
    <div className="flex flex-col min-h-svh w-full  justify-center p-6 md:p-10 ">
      <Table className=" border border-black">
        <TableCaption>這是我的所有商品👆🏻</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>產品名稱</TableHead>
            <TableHead>原價</TableHead>
            <TableHead>售價</TableHead>
            <TableHead>是否啟用</TableHead>
            <TableHead>查看細節</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">{product.title}</TableCell>
              <TableCell>
                <del>{product.origin_price}</del>
              </TableCell>
              <TableCell>{product.price}</TableCell>
              <TableCell>{product.is_enabled ? "啟用" : "未啟用"}</TableCell>
              <TableCell>
                <Button
                  className=" cursor-pointer"
                  onClick={() => setTempProduct(product)}
                >
                  查看
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="mt-6">
        {tempProduct ? (
          <Card className="w-fit">
            <CardHeader>
              <CardTitle>商品名稱：{tempProduct.title}</CardTitle>
              <CardDescription>{tempProduct.content}</CardDescription>
              <CardAction>
                <Button
                  className="cursor-pointer"
                  onClick={() => setTempProduct(null)}
                >
                  關閉
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="md:w-96 overflow-hidden md:h-96 border rounded-2xl">
                <img
                  src={tempProduct.imageUrl}
                  alt="picture"
                  className="object-cover h-full w-full"
                ></img>
              </div>
              <div className="mt-4 flex">
                <h3>商品分類：</h3>
                <p>{tempProduct.category}</p>
              </div>
              <div className="mt-4">
                <h3>商品描述：</h3>
                <p>{tempProduct.description}</p>
              </div>
              <div className="mt-4 flex">
                <h3>商品價格：</h3>

                <p>
                  <del className="text-neutral-400">
                    {" "}
                    {tempProduct.origin_price}{" "}
                  </del>{" "}
                  {tempProduct.price} 元 / {tempProduct.unit}
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex space-x-4">
              {tempProduct.imagesUrl.map((img) => {
                return (
                  <div
                    key={img}
                    className="md:w-32 overflow-hidden md:h-32 border rounded-2xl"
                  >
                    <img
                      src={img}
                      alt="picture"
                      className=" object-cover h-full w-full"
                    ></img>
                  </div>
                );
              })}
            </CardFooter>
          </Card>
        ) : (
          <p className="text-red-500">隨便選個商品看看吧！！！</p>
        )}
      </div>
    </div>
  );
}
