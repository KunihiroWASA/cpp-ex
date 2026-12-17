var e=`#include <iostream>
using namespace std;

// Polygon を抽象クラスに修正する
class Polygon {
  public:
    int height;
    int width;
    virtual ~Polygon() = default;
    void set_hw(int h, int w) {
        height = h;
        width = w;
    }
    virtual void show_area() = 0;
};

// 以下は修正しない．
// Rectangle：長方形
class Rectangle : public Polygon {
  public:
    void show_area() override {
        cout << height * width << endl;
    }
};
// Isosceles：2等辺三角形
class Isosceles : public Polygon {
  public:
    void show_area() override {
        cout << height * width * 0.5 << endl;
    }
};

void func(Polygon* p) {
    // 面積を出力
    p->show_area();
}
int main() {
    Rectangle r;
    r.set_hw(10, 20);
    Isosceles i;
    i.set_hw(10, 20);

    func(&r);  // 200
    func(&i);  // 100

    // 抽象クラスのオブジェクトは作れない．
    // 次の行のコメントを外すと，修正後はコンパイルエラーになる．
    // Polygon p;

    return 0;
}
`;export{e as default};