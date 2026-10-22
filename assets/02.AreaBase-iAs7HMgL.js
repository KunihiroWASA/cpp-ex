var e=`#include <iostream>

class AreaBase {
  public:
    double height;
    double width;
};

class Rectangle : public AreaBase {
  public:
    Rectangle(double h, double w) {
        height = h;
        width = w;
    }
    double area();
};

double Rectangle::area() {
    return height * width;
}

class Isosceles : public AreaBase {
  public:
    Isosceles(double h, double w) {
        height = h;
        width = w;
    }
    double area();
};

double Isosceles::area() {
    return height * width / 2;
}

// main 関数は編集しないこと．
int main()
{
    Rectangle r(3.14, 2);
    Isosceles i(3.14, 5);
    std::cout << "高さ 3.14, 幅 2 の長方形の面積は " << r.area() <<  std::endl; 
    std::cout << "高さ 3.14, 幅 5 の二等辺三角形の面積は " << i.area() <<  std::endl; 
  return 0;
}
`;export{e as default};