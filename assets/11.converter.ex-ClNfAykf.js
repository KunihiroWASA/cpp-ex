var e=`#include <iostream>
using namespace std;

class Rat {
  private:
    int numerator;
    int denominator;

  public:
    Rat(int i, int j) : numerator{i}, denominator{j} {}

    operator double() {
        return (double)numerator / denominator;
    }
};

int main() {
    Rat r(1, 3);

    cout << r + 0.1 << endl;
    return 0;
}
`;export{e as default};