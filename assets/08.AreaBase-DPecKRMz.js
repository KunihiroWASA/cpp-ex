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

// これより下は編集しない．
int main() {
    Rectangle r(3, 4);
    Isosceles i(3, 4);

    std::cout << "高さ 3, 幅 4 の長方形の面積は"  << r.area() << std::endl;
    std::cout << "高さ 3, 幅 4 の二等辺三角形の面積は" << i.area() << std::endl;
}`;export{e as default};